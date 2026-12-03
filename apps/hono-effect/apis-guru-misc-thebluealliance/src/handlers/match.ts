import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const matchHandler = new Hono()
  .get(
    '/match/:match_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/simple',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/timeseries',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/zebra_motionworks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
