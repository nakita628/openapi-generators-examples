import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserSchema,
  _401UnauthorizedResponse,
  _406NotAcceptableResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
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

export const usersHandler = new Hono().get(
  '/users',
  describeRoute({
    summary: 'Get the authenticated user',
    description: 'Retrieve the user associated with the provided API key.\n',
    operationId: 'get-user',
    tags: ['Users'],
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
      },
      '401': _401UnauthorizedResponse,
      '406': _406NotAcceptableResponse,
      '429': _429RateLimitResponse,
      '500': _500InternalServerErrorResponse,
      '503': _503ServiceUnavailableResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
