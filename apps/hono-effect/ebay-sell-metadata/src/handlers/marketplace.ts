import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const marketplaceHandler = new Hono()
  .get(
    '/marketplace/:marketplace_id/get_automotive_parts_compatibility_policies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_extended_producer_responsibility_policies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_hazardous_materials_labels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_item_condition_policies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_listing_structure_policies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_negotiated_price_policies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_return_policies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
