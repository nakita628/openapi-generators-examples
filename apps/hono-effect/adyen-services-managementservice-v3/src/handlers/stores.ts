import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  LogoSchema,
  StoreCreationWithMerchantCodeRequestSchema,
  TerminalSettingsSchema,
  UpdateStoreRequestSchema,
} from '../components'

export const storesHandler = new Hono()
  .get(
    '/stores',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          pageSize: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          reference: Schema.optionalKey(Schema.String),
          merchantId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stores',
    sValidator('json', Schema.toStandardSchemaV1(StoreCreationWithMerchantCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:storeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stores/:storeId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateStoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:storeId/terminalLogos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stores/:storeId/terminalLogos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LogoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stores/:storeId/terminalSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stores/:storeId/terminalSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TerminalSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stores/:storeId/terminalThemes/unapply',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stores/:storeId/terminalThemes/:id/apply',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
