import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const marketplaceHandler = new Hono()
  .get(
    '/marketplace/:marketplace_id/get_automotive_parts_compatibility_policies',
    tbValidator('param', Type.Object({ marketplace_id: Type.String() })),
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_extended_producer_responsibility_policies',
    tbValidator('param', Type.Object({ marketplace_id: Type.String() })),
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_hazardous_materials_labels',
    tbValidator('param', Type.Object({ marketplace_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_item_condition_policies',
    tbValidator('param', Type.Object({ marketplace_id: Type.String() })),
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_listing_structure_policies',
    tbValidator('param', Type.Object({ marketplace_id: Type.String() })),
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_negotiated_price_policies',
    tbValidator('param', Type.Object({ marketplace_id: Type.String() })),
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_return_policies',
    tbValidator('param', Type.Object({ marketplace_id: Type.String() })),
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
