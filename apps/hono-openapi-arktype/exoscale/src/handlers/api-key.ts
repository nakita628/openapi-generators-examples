import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ 'api-keys?': type(IamApiKeySchema).array() })),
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
      type({
        'role-id': type('string.uuid').describe('IAM API Key Role ID'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('IAM API Key Name'),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
