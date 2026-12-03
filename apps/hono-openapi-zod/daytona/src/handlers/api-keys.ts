import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CreateApiKeySchema, ApiKeyResponseSchema, ApiKeyListSchema } from '../components'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    describeRoute({
      operationId: 'listApiKeys',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ApiKeyListSchema)) } },
          description: 'API keys retrieved successfully.',
        },
        '500': { description: 'Error fetching API keys.' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List API keys',
      tags: ['api-keys'],
    }),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-keys',
    describeRoute({
      operationId: 'createApiKey',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ApiKeyResponseSchema) } },
          description: 'API key created successfully.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create API key',
      tags: ['api-keys'],
    }),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    validator('json', CreateApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-keys/current',
    describeRoute({
      operationId: 'getCurrentApiKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiKeyListSchema) } },
          description: 'API key retrieved successfully.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: "Get current API key's details",
      tags: ['api-keys'],
    }),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-keys/:name',
    describeRoute({
      operationId: 'getApiKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiKeyListSchema) } },
          description: 'API key retrieved successfully.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get API key',
      tags: ['api-keys'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:name',
    describeRoute({
      operationId: 'deleteApiKey',
      responses: { '204': { description: 'API key deleted successfully.' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete API key',
      tags: ['api-keys'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:userId/:name',
    describeRoute({
      operationId: 'deleteApiKeyForUser',
      responses: { '204': { description: 'API key deleted successfully.' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete API key for user',
      tags: ['api-keys'],
    }),
    validator('param', z.object({ userId: z.string(), name: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
