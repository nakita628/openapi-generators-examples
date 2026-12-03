import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { PaySlipSchema } from '../components'

export const paySlipsHandler = new Hono()
  .get(
    '/PaySlips',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt()),
          ),
          PayRunID: Schema.String.check(Schema.isUUID()),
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
    '/PaySlips/:PaySlipID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ PaySlipID: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/PaySlips/:PaySlipID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ PaySlipID: Schema.String.check(Schema.isUUID()) })),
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
    sValidator('json', Schema.toStandardSchemaV1(PaySlipSchema)),
    (c) => { throw new Error('Not implemented') },
  )
