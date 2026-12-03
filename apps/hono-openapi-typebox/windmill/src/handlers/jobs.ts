import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const jobsHandler = new Hono()
  .get(
    '/jobs/db_clock',
    describeRoute({
      summary: 'get db clock',
      operationId: 'getDbClock',
      tags: ['job'],
      responses: {
        '200': {
          description: 'the timestamp of the db that can be used to compute the drift',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/completed/count_by_tag',
    describeRoute({
      summary: 'Count jobs by tag',
      operationId: 'countJobsByTag',
      tags: ['job'],
      responses: {
        '200': {
          description: 'Job counts by tag',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(Type.Object({ tag: Type.String(), count: Type.Integer() })),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          horizon_secs: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          workspace_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
