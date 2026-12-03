import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiKeyCreateDtoSchema,
  ApiKeyCreateResponseDtoSchema,
  ApiKeyResponseDtoSchema,
  ApiKeyUpdateDtoSchema,
} from '../components'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    describeRoute({
      description: 'Retrieve all API keys of the current user.',
      operationId: 'getApiKeys',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ApiKeyResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'List all API keys',
      tags: ['API keys'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-keys',
    describeRoute({
      description: 'Creates a new API key. It will be limited to the permissions specified.',
      operationId: 'createApiKey',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ApiKeyCreateResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create an API key',
      tags: ['API keys'],
    }),
    validator('json', ApiKeyCreateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-keys/me',
    describeRoute({
      description: 'Retrieve the API key that is used to access this endpoint.',
      operationId: 'getMyApiKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiKeyResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve the current API key',
      tags: ['API keys'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-keys/:id',
    describeRoute({
      description: 'Retrieve an API key by its ID. The current user must own this API key.',
      operationId: 'getApiKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiKeyResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve an API key',
      tags: ['API keys'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api-keys/:id',
    describeRoute({
      description:
        'Updates the name and permissions of an API key by its ID. The current user must own this API key.',
      operationId: 'updateApiKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiKeyResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update an API key',
      tags: ['API keys'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator('json', ApiKeyUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:id',
    describeRoute({
      description:
        'Deletes an API key identified by its ID. The current user must own this API key.',
      operationId: 'deleteApiKey',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete an API key',
      tags: ['API keys'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-keys/:id/rotate',
    describeRoute({
      description:
        'Generates a new secret for an API key, immediately invalidating the previous one. The current user must own this API key.',
      operationId: 'rotateApiKey',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ApiKeyCreateResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Rotate an API key',
      tags: ['API keys'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
