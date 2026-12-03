import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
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
    validator('param', v.object({ storage_policy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
