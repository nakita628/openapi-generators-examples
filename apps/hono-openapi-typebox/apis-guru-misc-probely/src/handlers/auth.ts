import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LoginSchema,
  TokenBodySchema,
  BadRequestErrorResponse,
  InternalServerErrorResponse,
  TokenResponse,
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

export const authHandler = new Hono()
  .post(
    '/auth/obtain/',
    describeRoute({
      description:
        'The received token should be used for authenticated requests by including in the Authorization header as `Authorization: JWT <token>`.\n',
      responses: {
        '200': TokenResponse,
        '400': BadRequestErrorResponse,
        '500': InternalServerErrorResponse,
      },
      security: [],
      summary: 'Authenticate user',
      tags: ['Login'],
    }),
    validator('json', toStandardSchemaV1(LoginSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/refresh/',
    describeRoute({
      responses: {
        '200': TokenResponse,
        '400': BadRequestErrorResponse,
        '500': InternalServerErrorResponse,
      },
      security: [],
      summary: 'Replace token with a new one',
      tags: ['Login'],
    }),
    validator('json', toStandardSchemaV1(Type.Object({ token: Type.Optional(TokenBodySchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/revoke/',
    describeRoute({
      responses: {
        '200': TokenResponse,
        '400': BadRequestErrorResponse,
        '500': InternalServerErrorResponse,
      },
      security: [],
      summary: 'Revoke a token',
      tags: ['Login'],
    }),
    validator('json', toStandardSchemaV1(Type.Object({ token: Type.Optional(TokenBodySchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/verify/',
    describeRoute({
      description: 'Check for the validity of a user token.\n',
      responses: {
        '200': TokenResponse,
        '400': BadRequestErrorResponse,
        '500': InternalServerErrorResponse,
      },
      security: [],
      summary: 'Verify a token',
      tags: ['Login'],
    }),
    validator('json', toStandardSchemaV1(Type.Object({ token: Type.Optional(TokenBodySchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
