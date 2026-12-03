import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorGenericSchema, IdentitySchemaSchema, IdentitySchemasResponse } from '../components'

export const schemasHandler = new Hono()
  .get(
    '/schemas',
    describeRoute({
      description: 'Returns a list of all identity schemas currently in use.',
      operationId: 'listIdentitySchemas',
      responses: {
        '200': IdentitySchemasResponse,
        default: {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
      },
      summary: 'Get all Identity Schemas',
      tags: ['identity'],
    }),
    validator(
      'query',
      z.object({
        per_page: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(500n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schemas/:id',
    describeRoute({
      description: 'Return a specific identity schema.',
      operationId: 'getIdentitySchema',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IdentitySchemaSchema) } },
          description: 'identitySchema',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
      },
      summary: 'Get Identity JSON Schema',
      tags: ['identity'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
