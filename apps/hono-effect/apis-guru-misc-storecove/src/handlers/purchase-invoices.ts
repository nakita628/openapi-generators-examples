import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const purchaseInvoicesHandler = new Hono()
  .get(
    '/purchase_invoices/:guid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pmv: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.check(Schema.isUUID()),
          packaging: Schema.Literals(['json', 'ubl', 'original']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pmv: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging/:package_version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.check(Schema.isUUID()),
          packaging: Schema.Literal('ubl').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ubl')),
          ),
          package_version: Schema.Literals([
            'si11',
            'si12',
            'si20',
            'aunz',
            'sg',
            'jp',
            'en16931',
            'original',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('si11'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
