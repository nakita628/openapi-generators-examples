import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ storage_policy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
