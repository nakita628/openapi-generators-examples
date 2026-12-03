import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UnauthenticatedResponse, RateLimitedResponse } from '../components'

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

export const authDeleteHandler = new Hono().post(
  '/auth.delete',
  describeRoute({
    tags: ['Auth'],
    summary: 'Sign out',
    description:
      "Sign out the authenticated user. This rotates the user's token secret, immediately invalidating all existing API tokens and sessions for that user.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ success: Type.Optional(Type.Boolean({ examples: [true] })) }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'authDelete',
  }),
  validator('json', toStandardSchemaV1(Type.Object({}))),
  (c) => { throw new Error('Not implemented') },
)
