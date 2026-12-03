import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const homeHandler = new Hono().get(
  '/home/highlights',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('web')),
        ),
        availability: Schema.Literals(['all', 'available']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('available')),
        ),
        mixin: Schema.optionalKey(
          Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
