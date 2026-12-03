import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { HistoryRecordsSchema, RepeatingInvoicesSchema } from '../components'

export const repeatingInvoicesHandler = new Hono()
  .get(
    '/RepeatingInvoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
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
    '/RepeatingInvoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
    sValidator('json', Schema.toStandardSchemaV1(RepeatingInvoicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/RepeatingInvoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
    sValidator('json', Schema.toStandardSchemaV1(RepeatingInvoicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ RepeatingInvoiceID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/RepeatingInvoices/:RepeatingInvoiceID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ RepeatingInvoiceID: Schema.String.check(Schema.isUUID()) }),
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
    sValidator('json', Schema.toStandardSchemaV1(RepeatingInvoicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ RepeatingInvoiceID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:AttachmentID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RepeatingInvoiceID: Schema.String.check(Schema.isUUID()),
          AttachmentID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RepeatingInvoiceID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RepeatingInvoiceID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RepeatingInvoiceID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/History',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ RepeatingInvoiceID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/RepeatingInvoices/:RepeatingInvoiceID/History',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ RepeatingInvoiceID: Schema.String.check(Schema.isUUID()) }),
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
    sValidator('json', Schema.toStandardSchemaV1(HistoryRecordsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
