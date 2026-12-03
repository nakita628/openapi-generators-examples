import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        query: v.optional(v.string()),
        scope: v.optional(v.string(), 'all'),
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
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs',
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    sValidator('json', HubCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hubs/:hub_id',
    sValidator('param', v.object({ hub_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hubs/:hub_id',
    sValidator('param', v.object({ hub_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    sValidator('json', HubUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hubs/:hub_id',
    sValidator('param', v.object({ hub_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs/:hub_id/copy',
    sValidator('param', v.object({ hub_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    sValidator('json', HubCopyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs/:hub_id/manage_items',
    sValidator('param', v.object({ hub_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    sValidator('json', HubItemsManageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
