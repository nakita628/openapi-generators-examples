import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { RowSearchSchema, NameSearchSchema, ViewSchema } from '../components'

export const viewsHandler = new Hono()
  .post(
    '/views',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-budibase-app-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/views/:viewId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ viewId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-budibase-app-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/views/:viewId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ viewId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-budibase-app-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/views/:viewId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ viewId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-budibase-app-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/search',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-budibase-app-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NameSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/:viewId/rows/search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ viewId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-budibase-app-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RowSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
