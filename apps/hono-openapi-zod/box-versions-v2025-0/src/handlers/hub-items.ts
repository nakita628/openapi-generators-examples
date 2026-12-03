import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      hub_id: z.string(),
      parent_id: z.string().exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  ),
  validator('header', z.object({ 'box-version': z.literal('2025.0') })),
  (c) => { throw new Error('Not implemented') },
)
