import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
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
    validator('param', v.object({ api_key_id: v.string() })),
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
    validator('param', v.object({ api_key_id: v.string() })),
    validator('json', UpdateApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
