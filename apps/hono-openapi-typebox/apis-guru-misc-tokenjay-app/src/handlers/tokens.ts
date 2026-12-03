import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CheckResponseSchema, GenuineTokenSchema, TokenPriceSchema } from '../components'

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

export const tokensHandler = new Hono()
  .get(
    '/tokens/check/:tokenId/:tokenName',
    describeRoute({
      operationId: 'checkToken',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(CheckResponseSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
      },
      summary: 'Check a token verification',
      tags: ['tokenVerification'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tokenId: Type.String(), tokenName: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/listBlocked',
    describeRoute({
      operationId: 'listBlocked',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
      },
      summary: 'Lists all blocked tokens',
      tags: ['tokenVerification'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/listGenuine',
    describeRoute({
      operationId: 'listGenuine',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(GenuineTokenSchema))) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
      },
      summary: 'Lists all genuine tokens known',
      tags: ['tokenVerification'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/prices/all',
    describeRoute({
      operationId: 'getTokenPrices',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(TokenPriceSchema))) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
      },
      summary: 'Lists all token prices and available volume',
      tags: ['tokenPrices'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/prices/:tokenId',
    describeRoute({
      operationId: 'getTokenPrice',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(TokenPriceSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
      },
      summary: 'Lists price and available volume for a certain token',
      tags: ['tokenPrices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tokenId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
