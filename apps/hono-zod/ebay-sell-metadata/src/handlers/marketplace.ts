import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const marketplaceHandler = new Hono()
  .get(
    '/marketplace/:marketplace_id/get_automotive_parts_compatibility_policies',
    sValidator('param', z.object({ marketplace_id: z.string() })),
    sValidator('query', z.object({ filter: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_extended_producer_responsibility_policies',
    sValidator('param', z.object({ marketplace_id: z.string() })),
    sValidator('query', z.object({ filter: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_hazardous_materials_labels',
    sValidator('param', z.object({ marketplace_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_item_condition_policies',
    sValidator('param', z.object({ marketplace_id: z.string() })),
    sValidator('query', z.object({ filter: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_listing_structure_policies',
    sValidator('param', z.object({ marketplace_id: z.string() })),
    sValidator('query', z.object({ filter: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_negotiated_price_policies',
    sValidator('param', z.object({ marketplace_id: z.string() })),
    sValidator('query', z.object({ filter: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_return_policies',
    sValidator('param', z.object({ marketplace_id: z.string() })),
    sValidator('query', z.object({ filter: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
