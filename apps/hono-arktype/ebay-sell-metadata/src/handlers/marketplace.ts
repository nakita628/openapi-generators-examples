import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const marketplaceHandler = new Hono()
  .get(
    '/marketplace/:marketplace_id/get_automotive_parts_compatibility_policies',
    sValidator('param', type({ marketplace_id: 'string' })),
    sValidator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_extended_producer_responsibility_policies',
    sValidator('param', type({ marketplace_id: 'string' })),
    sValidator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_hazardous_materials_labels',
    sValidator('param', type({ marketplace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_item_condition_policies',
    sValidator('param', type({ marketplace_id: 'string' })),
    sValidator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_listing_structure_policies',
    sValidator('param', type({ marketplace_id: 'string' })),
    sValidator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_negotiated_price_policies',
    sValidator('param', type({ marketplace_id: 'string' })),
    sValidator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_return_policies',
    sValidator('param', type({ marketplace_id: 'string' })),
    sValidator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
