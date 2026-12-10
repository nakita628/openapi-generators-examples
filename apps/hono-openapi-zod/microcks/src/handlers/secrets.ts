import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SecretSchema, CounterSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    describeRoute({
      tags: ['config'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(SecretSchema)) } },
          description: 'List of found Secrets',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetSecrets',
      summary: 'Get Secrets',
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    describeRoute({
      tags: ['config'],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SecretSchema) } },
          description: 'Created Secret',
        },
      },
      security: [{ 'jwt-bearer': ['admin'] }],
      operationId: 'CreateSecret',
      summary: 'Create a new Secret',
    }),
    validator('json', SecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:id',
    describeRoute({
      tags: ['config'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SecretSchema) } },
          description: 'Found Secret',
        },
      },
      security: [{ 'jwt-bearer': ['admin'] }],
      operationId: 'GetSecret',
      summary: 'Get Secret',
      description: 'Retrieve a Secret',
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/secrets/:id',
    describeRoute({
      tags: ['config'],
      responses: { '200': { description: 'Updated Secret' } },
      security: [{ 'jwt-bearer': ['admin'] }],
      operationId: 'UpdateSecret',
      summary: 'Update Secret',
      description: 'Update a Secret',
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/:id',
    describeRoute({
      tags: ['config'],
      responses: { '200': { description: 'Secret has been deleted' } },
      security: [{ 'jwt-bearer': ['admin'] }],
      operationId: 'DeleteSecret',
      summary: 'Delete Secret',
      description: 'Delete a Secret',
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/count',
    describeRoute({
      tags: ['config'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CounterSchema) } },
          description: 'Number of Secrets in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetSecretsCounter',
      summary: 'Get the Secrets counter',
    }),
    (c) => { throw new Error('Not implemented') },
  )
