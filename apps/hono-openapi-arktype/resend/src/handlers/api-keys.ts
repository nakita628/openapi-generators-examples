import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateApiKeyRequestSchema,
  CreateApiKeyResponseSchema,
  ListApiKeysResponseSchema,
  DeleteApiKeyResponseSchema,
  UpdateApiKeyRequestSchema,
  UpdateApiKeyResponseSchema,
} from '../components'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    describeRoute({
      operationId: 'api-keys/list',
      tags: ['API Keys'],
      summary: 'Retrieve a list of API keys',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListApiKeysResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-keys',
    describeRoute({
      operationId: 'api-keys/create',
      tags: ['API Keys'],
      summary: 'Create a new API key',
      responses: {
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CreateApiKeyResponseSchema) } },
        },
      },
    }),
    validator('json', CreateApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:api_key_id',
    describeRoute({
      operationId: 'api-keys/remove',
      tags: ['API Keys'],
      summary: 'Remove an existing API key',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeleteApiKeyResponseSchema) } },
        },
      },
    }),
    validator('param', type({ api_key_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api-keys/:api_key_id',
    describeRoute({
      operationId: 'api-keys/update',
      tags: ['API Keys'],
      summary: 'Update an existing API key',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UpdateApiKeyResponseSchema) } },
        },
      },
    }),
    validator('param', type({ api_key_id: 'string' })),
    validator('json', UpdateApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
