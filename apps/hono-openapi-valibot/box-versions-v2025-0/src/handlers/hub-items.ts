import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, HubItemsSchema } from '../components'

export const hubItemsHandler = new Hono().get(
  '/hub_items',
  describeRoute({
    operationId: 'get_hub_items_v2025.0',
    summary: 'Get Box Hub items',
    description: 'Retrieves all items associated with a Box Hub.',
    responses: {
      '200': {
        description: 'Retrieves the items associated with the specified Box Hub.',
        content: { 'application/json': { schema: resolver(HubItemsSchema) } },
      },
      '401': {
        description:
          'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '404': {
        description:
          'Returned if the Box Hub is not found, or the user does not\nhave access to the Box Hub.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      default: {
        description: 'An unexpected client error.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['Box Hub Items'],
  }),
  validator(
    'query',
    v.object({
      hub_id: v.string(),
      parent_id: v.optional(v.string()),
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
