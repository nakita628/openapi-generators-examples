import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AssetSchema, AssetStatusQueryParamSchema } from '../components'

export const assetsHandler = new Hono()
  .get(
    '/Assets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: AssetStatusQueryParamSchema,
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [5] }),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals([
              'AssetType',
              'AssetName',
              'AssetNumber',
              'PurchaseDate',
              'PurchasePrice',
              'DisposalDate',
              'DisposalPrice',
            ]).annotate({ jsonSchemaExamples: ['AssetName'] }),
          ),
          sortDirection: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['ASC'] }),
          ),
          filterBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Company Car'] }),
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
    '/Assets',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Assets/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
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
