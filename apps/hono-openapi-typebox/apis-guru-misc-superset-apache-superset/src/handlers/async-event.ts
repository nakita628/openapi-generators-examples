import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _401Response, _500Response } from '../components'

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

export const asyncEventHandler = new Hono().get(
  '/async_event/',
  describeRoute({
    description:
      "Reads off of the Redis events stream, using the user's JWT token and optional query params for last event received.",
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  result: Type.Optional(
                    Type.Array(
                      Type.Object({
                        channel_id: Type.Optional(Type.String()),
                        errors: Type.Optional(Type.Array(Type.Object({}))),
                        id: Type.Optional(Type.String()),
                        job_id: Type.Optional(Type.String()),
                        result_url: Type.Optional(Type.String()),
                        status: Type.Optional(Type.String()),
                        user_id: Type.Optional(Type.Integer()),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Async event results',
      },
      '401': _401Response,
      '500': _500Response,
    },
    security: [{ jwt: [] }],
    tags: ['AsyncEventsRestApi'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ last_id: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
