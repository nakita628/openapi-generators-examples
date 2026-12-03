import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  HubCopyRequestSchema,
  HubCreateRequestSchema,
  HubItemsManageRequestSchema,
  HubUpdateRequestSchema,
} from '../components'

export const hubsHandler = new Hono()
  .get(
    '/hubs',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        scope: z.string().default('all').exactOptional(),
        sort: z.string().default('relevance').exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs',
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    sValidator('json', HubCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hubs/:hub_id',
    sValidator('param', z.object({ hub_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hubs/:hub_id',
    sValidator('param', z.object({ hub_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    sValidator('json', HubUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hubs/:hub_id',
    sValidator('param', z.object({ hub_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs/:hub_id/copy',
    sValidator('param', z.object({ hub_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    sValidator('json', HubCopyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs/:hub_id/manage_items',
    sValidator('param', z.object({ hub_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    sValidator('json', HubItemsManageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
