import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'query?': 'string',
        'scope?': 'string',
        'sort?': 'string',
        'direction?': "'ASC' | 'DESC'",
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
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs',
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    sValidator('json', HubCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hubs/:hub_id',
    sValidator('param', type({ hub_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hubs/:hub_id',
    sValidator('param', type({ hub_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    sValidator('json', HubUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hubs/:hub_id',
    sValidator('param', type({ hub_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs/:hub_id/copy',
    sValidator('param', type({ hub_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    sValidator('json', HubCopyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs/:hub_id/manage_items',
    sValidator('param', type({ hub_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    sValidator('json', HubItemsManageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
