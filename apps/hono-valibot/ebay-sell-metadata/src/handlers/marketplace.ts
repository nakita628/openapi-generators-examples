import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const marketplaceHandler = new Hono()
  .get(
    '/marketplace/:marketplace_id/get_automotive_parts_compatibility_policies',
    sValidator('param', v.object({ marketplace_id: v.string() })),
    sValidator('query', v.partial(v.object({ filter: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_extended_producer_responsibility_policies',
    sValidator('param', v.object({ marketplace_id: v.string() })),
    sValidator('query', v.partial(v.object({ filter: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_hazardous_materials_labels',
    sValidator('param', v.object({ marketplace_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_item_condition_policies',
    sValidator('param', v.object({ marketplace_id: v.string() })),
    sValidator('query', v.partial(v.object({ filter: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_listing_structure_policies',
    sValidator('param', v.object({ marketplace_id: v.string() })),
    sValidator('query', v.partial(v.object({ filter: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_negotiated_price_policies',
    sValidator('param', v.object({ marketplace_id: v.string() })),
    sValidator('query', v.partial(v.object({ filter: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_return_policies',
    sValidator('param', v.object({ marketplace_id: v.string() })),
    sValidator('query', v.partial(v.object({ filter: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
