import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ 'api-keys': v.array(IamApiKeySchema) }))),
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
      v.object({
        'role-id': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('IAM API Key Role ID'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('IAM API Key Name'),
        ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
