import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { JsonObjectSchema, LocationInputSchema } from '../components'

export const locationsHandler = new Hono()
  .get('/locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/locations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          onConflict: Schema.optionalKey(Schema.Literals(['refresh', 'reject'])),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String, type: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locations/by-query',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
          query: Schema.optionalKey(JsonObjectSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/locations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LocationInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/locations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locations/by-entity/:kind/:namespace/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ kind: Schema.String, namespace: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
