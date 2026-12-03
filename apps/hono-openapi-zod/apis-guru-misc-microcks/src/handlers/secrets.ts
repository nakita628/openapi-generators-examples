import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CounterSchema, SecretSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    describeRoute({
      operationId: 'GetSecrets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(SecretSchema)) } },
          description: 'List of found Secrets',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get Secrets',
      tags: ['config'],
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
