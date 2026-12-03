import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RegisterAccountRequestBodySchema,
  RequestCodeRequestBodySchema,
  RequestCodeResponseSchema,
  SetShardsRequestBodySchema,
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

export const accountHandler = new Hono()
  .post(
    '/account',
    describeRoute({
      deprecated: false,
      operationId: 'RequestCode',
      responses: {
        '201': {
          description:
            'Created: the account already exists. You are already registered, so you do not need to do anything else.',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RequestCodeResponseSchema)) },
          },
          description:
            'Created: the account does not exist. Depending on the method selected in the request, check your SMS or voice number for the registration code.',
        },
      },
      summary: 'Request-Code',
      tags: ['Registration'],
    }),
    validator('json', toStandardSchemaV1(RequestCodeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/shards',
    describeRoute({
      deprecated: false,
      operationId: 'SetShards',
      responses: { '200': { description: '' } },
      summary: 'Set-Shards',
      tags: ['Application'],
    }),
    validator('json', toStandardSchemaV1(SetShardsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/verify',
    describeRoute({
      deprecated: false,
      operationId: 'RegisterAccount',
      responses: { '200': { description: '' } },
      summary: 'Register-Account',
      tags: ['Registration'],
    }),
    validator('json', toStandardSchemaV1(RegisterAccountRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
