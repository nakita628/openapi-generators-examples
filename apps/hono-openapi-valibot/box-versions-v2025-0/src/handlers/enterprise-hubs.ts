import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, HubsSchema } from '../components'

export const enterpriseHubsHandler = new Hono().get(
  '/enterprise_hubs',
  describeRoute({
    operationId: 'get_enterprise_hubs_v2025.0',
    summary: 'List all Box Hubs for requesting enterprise',
    description:
      'Retrieves all Box Hubs for a given enterprise.\n\nAdmins or Hub Co-admins of an enterprise\nwith GCM scope can make this call.',
    responses: {
      '200': {
        description: 'Returns all Box Hubs for the given user or enterprise.',
        content: { 'application/json': { schema: resolver(HubsSchema) } },
      },
      default: {
        description: 'An unexpected client error.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['Box Hubs'],
  }),
  validator(
    'query',
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.string(), 'relevance'),
      direction: v.optional(v.picklist(['ASC', 'DESC'])),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  ),
  validator('header', v.object({ 'box-version': v.literal('2025.0') })),
  (c) => { throw new Error('Not implemented') },
)
