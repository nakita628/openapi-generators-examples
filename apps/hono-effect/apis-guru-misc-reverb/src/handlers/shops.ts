import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const shopsHandler = new Hono()
  .get(
    '/shops/:id/storefronts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:shop_id/shipping_profiles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shop_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_listing_count: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug/feedback',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug/feedback/buyer',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug/feedback/seller',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
