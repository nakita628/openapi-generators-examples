import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { FileObjectSchema, UploadObjectSchema, AssociationSchema } from '../components'

export const filesHandler = new Hono()
  .get(
    '/Files',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({ jsonSchemaExamples: [2] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['Name', 'Size', 'CreatedDateUTC']).annotate({
              jsonSchemaExamples: ['CreatedDateUTC'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Files',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(UploadObjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Files/:FileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Files/:FileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FileObjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Files/:FileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Files/:FolderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(UploadObjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Files/:FileId/Content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Files/:FileId/Associations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Files/:FileId/Associations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssociationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Files/:FileId/Associations/:ObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FileId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          ObjectId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
