import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BuildStatusSchema, ErrorResponse } from '../components'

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

export const accountIdHandler = new Hono().get(
  '/:account_id/builds/status',
  describeRoute({
    operationId: 'getAccountBuildStatus',
    summary: "Get a team's build status",
    description:
      "Returns the team's counts of active, concurrency-pending, and enqueued builds, and its build minutes usage.",
    tags: ['build'],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(BuildStatusSchema))),
          },
        },
      },
      default: ErrorResponse,
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ account_id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
