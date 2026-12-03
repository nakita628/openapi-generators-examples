import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'page_token?': 'string',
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
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
