import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, StoragePoliciesSchema, StoragePolicySchema } from '../components'

export const storagePoliciesHandler = new Hono()
  .get(
    '/storage_policies',
    describeRoute({
      description: 'Fetches all the storage policies in the enterprise.',
      operationId: 'get_storage_policies',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StoragePoliciesSchema) } },
          description: 'Returns a collection of storage policies.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List storage policies',
      tags: ['Storage policies'],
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
      description: 'Fetches a specific storage policy.',
      operationId: 'get_storage_policies_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StoragePolicySchema) } },
          description: 'Returns a storage policy object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get storage policy',
      tags: ['Storage policies'],
    }),
    validator('param', v.object({ storage_policy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
