import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AcatsDtccStatusSchema,
  AcatsDtccTransferTypeSchema,
  AcatsInitiateTransferRequestSchema,
  AcatsPageTokenSchema,
  AcatsTimestampSchema,
  AcatsTransferDirectionSchema,
  AcatsTransferStatusSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/acats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_number: Schema.optionalKey(Schema.String),
          transfer_type: Schema.optionalKey(AcatsDtccTransferTypeSchema),
          transfer_direction: Schema.optionalKey(AcatsTransferDirectionSchema),
          transfer_status: Schema.optionalKey(AcatsTransferStatusSchema),
          dtcc_status: Schema.optionalKey(AcatsDtccStatusSchema),
          contra_broker_number: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(AcatsTimestampSchema),
          until: Schema.optionalKey(AcatsTimestampSchema),
          sort_direction: Schema.Literals(['ASC', 'DESC'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('DESC')))
            .annotate({ description: 'Sort direction for list results.' }),
          sort_by: Schema.Literals([
            'account_number',
            'total_transfer_value',
            'created_at',
            'contra_account_number',
            'contra_broker_number',
            'external_transfer_id',
            'settled_at',
            'status',
            'transfer_type',
            'updated_at',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('created_at'))),
          limit: Schema.optionalKey(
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
          page_token: Schema.optionalKey(AcatsPageTokenSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
          page_token: Schema.optionalKey(AcatsPageTokenSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/acats/:account_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AcatsInitiateTransferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id/:acats_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          acats_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/acats/:account_id/:acats_id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          acats_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1beta1/acats/contrabrokers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1beta1/logos/:symbol',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ symbol: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ placeholder: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
