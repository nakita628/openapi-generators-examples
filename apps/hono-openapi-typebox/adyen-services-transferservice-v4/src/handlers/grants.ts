import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CapitalGrantSchema,
  CapitalGrantInfoSchema,
  CapitalGrantsSchema,
  RestServiceErrorSchema,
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

export const grantsHandler = new Hono()
  .get(
    '/grants',
    describeRoute({
      tags: ['Capital'],
      summary: 'Get a capital account',
      description: 'Returns a list of grants with status and outstanding balances.',
      operationId: 'get-grants',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CapitalGrantsSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '404': {
          description: 'Not Found - the payment was not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
      },
      deprecated: true,
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ counterpartyAccountHolderId: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grants',
    describeRoute({
      tags: ['Capital'],
      summary: 'Request a grant payout',
      description: 'Requests the payout of the selected grant offer.',
      operationId: 'post-grants',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CapitalGrantSchema)),
              examples: {
                requestGrant: { $ref: '#/components/examples/post-grants-requestGrant-200' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '404': {
          description: 'Not Found - the payment was not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
      },
      deprecated: true,
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CapitalGrantInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grants/:id',
    describeRoute({
      tags: ['Capital'],
      summary: 'Get grant reference details',
      description: 'Returns the details of a capital account specified in the path.',
      operationId: 'get-grants-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CapitalGrantSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '404': {
          description: 'Not Found - the payment was not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
      },
      deprecated: true,
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
