import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '250',
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(500n),
          ),
          '250',
        ),
        page_token: v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
