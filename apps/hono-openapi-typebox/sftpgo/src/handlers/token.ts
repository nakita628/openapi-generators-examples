import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TokenSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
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

export const tokenHandler = new Hono().get(
  '/token',
  describeRoute({
    security: [{ BasicAuth: [] }],
    tags: ['token'],
    summary: 'Get a new admin access token',
    description: 'Returns an access token and its expiration',
    operationId: 'get_token',
    responses: {
      '200': {
        description: 'successful operation',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '500': InternalServerErrorResponse,
      default: DefaultResponseResponse,
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-sftpgo-otp': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
