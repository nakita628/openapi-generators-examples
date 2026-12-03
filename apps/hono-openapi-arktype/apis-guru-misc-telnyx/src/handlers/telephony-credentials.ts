import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TelephonyCredentialCreateRequestSchema,
  TelephonyCredentialUpdateRequestSchema,
  GetAllTelephonyCredentialResponseResponse,
  ListTagsResponseResponse,
  TelephonyCredentialResponseResponse,
} from '../components'

export const telephonyCredentialsHandler = new Hono()
  .get(
    '/telephony_credentials',
    describeRoute({
      description: 'List all On-demand Credentials.',
      operationId: 'findTelephonyCredentials',
      responses: {
        '200': GetAllTelephonyCredentialResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List all credentials',
      tags: ['Credentials'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[tag]?': 'string',
        'filter[name]?': 'string',
        'filter[status]?': 'string',
        'filter[resource_id]?': 'string',
        'filter[sip_username]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telephony_credentials',
    describeRoute({
      description: 'Create a credential.',
      operationId: 'CreateTelephonyCredential',
      responses: {
        '201': TelephonyCredentialResponseResponse,
        '422': { description: 'Bad request' },
      },
      summary: 'Create a credential',
      tags: ['Credentials'],
    }),
    validator('json', TelephonyCredentialCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telephony_credentials/tags',
    describeRoute({
      description: 'Returns a list of tags used on Credentials',
      operationId: 'listTags',
      responses: {
        '200': ListTagsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List all tags',
      tags: ['Credentials'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telephony_credentials/:id',
    describeRoute({
      description: 'Get the details of an existing On-demand Credential.',
      operationId: 'getTelephonyCredential',
      responses: {
        '200': TelephonyCredentialResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'Get a credential',
      tags: ['Credentials'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/telephony_credentials/:id',
    describeRoute({
      description: 'Delete an existing credential.',
      operationId: 'DeleteTelephonyCredential',
      responses: {
        '200': TelephonyCredentialResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Delete a credential',
      tags: ['Credentials'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/telephony_credentials/:id',
    describeRoute({
      description: 'Update an existing credential.',
      operationId: 'UpdateTelephonyCredential',
      responses: {
        '200': TelephonyCredentialResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update a credential',
      tags: ['Credentials'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', TelephonyCredentialUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telephony_credentials/:id/actions/:action',
    describeRoute({
      description:
        'Perform activate or deactivate action on provided Credential. Activate action will change the status to active, making it possible to connect calls with the credential. Deactivate action will change the status to inactive, making it impossible to connect calls with the credential.',
      operationId: 'telephonyCredentialAction',
      responses: {
        '200': TelephonyCredentialResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'Perform activate or deactivate action on provided Credential',
      tags: ['Credentials'],
    }),
    validator('param', type({ id: 'string', action: "'activate' | 'deactivate'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telephony_credentials/:id/token',
    describeRoute({
      description: 'Create an Access Token (JWT) for the credential.',
      operationId: 'CreateTelephonyCredentialToken',
      responses: {
        '201': {
          content: { 'text/plain': { schema: resolver(type('string')) } },
          description: 'JWT',
        },
        '404': { description: 'Resource not Found' },
      },
      summary: 'Create an Access Token.',
      tags: ['Access Tokens'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
