import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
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
    validator('param', z.object({ storage_policy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
