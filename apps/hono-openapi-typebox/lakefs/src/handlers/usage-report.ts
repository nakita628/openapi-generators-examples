import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InstallationUsageReportSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  NotFoundResponse,
} from '../components'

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

export const usageReportHandler = new Hono().get(
  '/usage-report/summary',
  describeRoute({
    tags: ['internal'],
    operationId: 'getUsageReportSummary',
    summary: 'get usage report summary',
    responses: {
      '200': {
        description: 'Usage report',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InstallationUsageReportSchema)),
          },
          'application/text': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
      },
      '401': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': { description: 'too many requests' },
      default: ServerErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
