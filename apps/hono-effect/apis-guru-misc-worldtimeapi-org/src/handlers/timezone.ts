import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const timezoneHandler = new Hono()
  .get('/timezone', (c) => { throw new Error('Not implemented') })
  .get(
    '/timezone/:area',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area.txt',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String, location: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location.txt',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String, location: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ area: Schema.String, location: Schema.String, region: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region.txt',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ area: Schema.String, location: Schema.String, region: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
