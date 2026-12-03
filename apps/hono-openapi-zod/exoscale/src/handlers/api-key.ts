import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { IamApiKeySchema, OperationSchema, IamApiKeyCreatedSchema } from '../components'

export const apiKeyHandler = new Hono()
  .get(
    '/api-key',
    describeRoute({
      tags: ['api-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(z.object({ 'api-keys': z.array(IamApiKeySchema).exactOptional() })),
            },
          },
        },
      },
      description: null,
      summary: 'List API keys',
      operationId: 'list-api-keys',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-key',
    describeRoute({
      tags: ['api-key'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(IamApiKeyCreatedSchema) } },
        },
      },
      description: null,
      summary: 'Create a new API key',
      operationId: 'create-api-key',
    }),
    validator(
      'json',
      z.object({
        'role-id': z.uuid().meta({ description: 'IAM API Key Role ID' }),
        name: z.string().min(1).max(255).meta({ description: 'IAM API Key Name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-key/:id',
    describeRoute({
      tags: ['api-key'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(IamApiKeySchema) } },
        },
      },
      description: null,
      summary: 'Get API key',
      operationId: 'get-api-key',
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-key/:id',
    describeRoute({
      tags: ['api-key'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete an API key',
      operationId: 'delete-api-key',
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
