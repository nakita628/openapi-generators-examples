import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StsAuthRequestSchema,
  AuthenticationTokenSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  BadRequestResponse,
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

export const stsHandler = new Hono().post(
  '/sts/login',
  describeRoute({
    tags: ['experimental'],
    operationId: 'stsLogin',
    summary: 'perform a login with STS',
    security: [],
    responses: {
      '200': {
        description: 'successful STS login',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AuthenticationTokenSchema)) },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '429': { description: 'too many requests' },
      default: ServerErrorResponse,
    },
  }),
  validator('json', toStandardSchemaV1(StsAuthRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
