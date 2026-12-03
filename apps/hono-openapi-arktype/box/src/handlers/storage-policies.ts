import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ClientErrorSchema, StoragePoliciesSchema, StoragePolicySchema } from '../components'

export const storagePoliciesHandler = new Hono()
  .get(
    '/storage_policies',
    describeRoute({
      operationId: 'get_storage_policies',
      summary: 'List storage policies',
      description: 'Fetches all the storage policies in the enterprise.',
      responses: {
        '200': {
          description: 'Returns a collection of storage policies.',
          content: { 'application/json': { schema: resolver(StoragePoliciesSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Standard and Zones Storage Policies'],
    }),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage_policies/:storage_policy_id',
    describeRoute({
      operationId: 'get_storage_policies_id',
      summary: 'Get storage policy',
      description: 'Fetches a specific storage policy.',
      responses: {
        '200': {
          description: 'Returns a storage policy object.',
          content: { 'application/json': { schema: resolver(StoragePolicySchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Standard and Zones Storage Policies'],
    }),
    validator('param', type({ storage_policy_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
