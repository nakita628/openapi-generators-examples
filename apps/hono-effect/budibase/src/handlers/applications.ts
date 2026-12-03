import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { ApplicationSchema, AppExportSchema, NameSearchSchema } from '../components'

export const applicationsHandler = new Hono()
  .post(
    '/applications',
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
    sValidator('json', Schema.toStandardSchemaV1(ApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:appId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/applications/:appId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/applications/:appId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/unpublish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/publish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encryptedPassword: Schema.optionalKey(
            Schema.String.annotate({ description: 'Password for the export if it is encrypted.' }),
          ),
          appExport: Schema.instanceOf(File).annotate({ description: 'The app export to import.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AppExportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/search',
    sValidator('json', Schema.toStandardSchemaV1(NameSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
