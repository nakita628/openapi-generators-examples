import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CounterSchema, SecretSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    describeRoute({
      operationId: 'GetSecrets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SecretSchema).array()) } },
          description: 'List of found Secrets',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get Secrets',
      tags: ['config'],
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    describeRoute({
      operationId: 'CreateSecret',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SecretSchema) } },
          description: 'Created Secret',
        },
      },
      security: [{ 'jwt-bearer': ['admin'] }],
      summary: 'Create a new Secret',
      tags: ['config'],
    }),
    validator('json', SecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/count',
    describeRoute({
      operationId: 'GetSecretsCounter',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CounterSchema) } },
          description: 'Number of Secrets in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get the Secrets counter',
      tags: ['config'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:id',
    describeRoute({
      description: 'Retrieve a Secret',
      operationId: 'GetSecret',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SecretSchema) } },
          description: 'Found Secret',
        },
      },
      security: [{ 'jwt-bearer': ['admin'] }],
      summary: 'Get Secret',
      tags: ['config'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/secrets/:id',
    describeRoute({
      description: 'Update a Secret',
      operationId: 'UpdateSecret',
      responses: { '200': { description: 'Updated Secret' } },
      security: [{ 'jwt-bearer': ['admin'] }],
      summary: 'Update Secret',
      tags: ['config'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/:id',
    describeRoute({
      description: 'Delete a Secret',
      operationId: 'DeleteSecret',
      responses: { '200': { description: 'Secret has been deleted' } },
      security: [{ 'jwt-bearer': ['admin'] }],
      summary: 'Delete Secret',
      tags: ['config'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
