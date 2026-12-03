import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AddAddressRequestSchema,
  AddKeyRequestSchema,
  AddKeyResponseSchema,
  ErrorResponseSchema,
  GetAllAddressesResponseSchema,
  GetAllKeysResponseSchema,
  KeySchema,
  UpdateKeyRequestSchema,
} from '../components'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    describeRoute({
      description: '',
      operationId: 'getAllAddresses',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAllAddressesResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
        '405': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid input',
        },
      },
      summary: 'Get all addresses you have access to',
      tags: ['addresses'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses',
    describeRoute({
      description: '',
      operationId: 'addAddress',
      responses: {
        '200': { description: 'successful operation' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
        '405': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid input',
        },
      },
      summary: 'Claim a new Mailscript address',
      tags: ['addresses'],
    }),
    validator('json', Schema.toStandardSchemaV1(AddAddressRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addresses/:address',
    describeRoute({
      description: '',
      operationId: 'deleteAddress',
      responses: {
        '204': { description: 'successful delete operation' },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
        '405': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid input',
        },
      },
      summary: 'Delete a mailscript address',
      tags: ['addresses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/keys',
    describeRoute({
      operationId: 'getAllKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAllKeysResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Address not found',
        },
      },
      summary: 'List address keys',
      tags: ['keys'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses/:address/keys',
    describeRoute({
      operationId: 'addKey',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddKeyResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Address not found',
        },
      },
      summary: 'Add address key',
      tags: ['keys'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AddKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:address/keys/:key',
    describeRoute({
      operationId: 'getKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeySchema)) },
          },
          description: 'successful operation',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Key not found',
        },
      },
      summary: 'Get address key',
      tags: ['keys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String, key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/addresses/:address/keys/:key',
    describeRoute({
      operationId: 'updateKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeySchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Key not found',
        },
      },
      summary: 'Update an address key',
      tags: ['keys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String, key: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addresses/:address/keys/:key',
    describeRoute({
      operationId: 'deleteKey',
      responses: {
        '204': { description: 'Successful delete operation' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Key not found',
        },
      },
      summary: 'Delete address key',
      tags: ['keys'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String, key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
