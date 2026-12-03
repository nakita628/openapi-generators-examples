import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, DataReportContentSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const safetyHandler = new Hono().post(
  '/safety/report',
  describeRoute({
    tags: ['User Safety'],
    summary: 'Report Content',
    description: 'Report a piece of content to the moderation team.',
    operationId: 'report_content_report_content',
    responses: {
      '204': { description: 'Success' },
      default: {
        description: 'An error occurred.',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
    },
    security: [{ 'Session Token': [] }],
  }),
  validator('json', toStandardSchemaV1(DataReportContentSchema)),
  (c) => { throw new Error('Not implemented') },
)
