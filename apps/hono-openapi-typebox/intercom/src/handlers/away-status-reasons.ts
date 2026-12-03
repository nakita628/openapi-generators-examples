import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AwayStatusReasonListSchema,
  IntercomVersionSchema,
  UnauthorizedResponse,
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

export const awayStatusReasonsHandler = new Hono().get(
  '/away_status_reasons',
  describeRoute({
    summary: 'List all away status reasons',
    tags: ['Away Status Reasons'],
    operationId: 'listAwayStatusReasons',
    description:
      'Returns a list of all away status reasons configured for the workspace, including deleted ones.',
    responses: {
      '200': {
        description: 'Successful response',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AwayStatusReasonListSchema)) },
        },
      },
      '401': UnauthorizedResponse,
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
