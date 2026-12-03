import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { RowSchema, TableSchema, RowSearchSchema, NameSearchSchema } from '../components'

export const tablesHandler = new Hono()
  .post(
    '/tables/:tableId/rows',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String }))),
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
    sValidator('json', Schema.toStandardSchemaV1(RowSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:tableId/rows/:rowId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String, rowId: Schema.String })),
    ),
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
    '/tables/:tableId/rows/:rowId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String, rowId: Schema.String })),
    ),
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
    sValidator('json', Schema.toStandardSchemaV1(RowSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:tableId/rows/:rowId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String, rowId: Schema.String })),
    ),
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
    '/tables/:tableId/rows/search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String }))),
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
  .post(
    '/tables',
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
    sValidator('json', Schema.toStandardSchemaV1(TableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:tableId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String }))),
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
    '/tables/:tableId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String }))),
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
    sValidator('json', Schema.toStandardSchemaV1(TableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:tableId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String }))),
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
    '/tables/search',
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
