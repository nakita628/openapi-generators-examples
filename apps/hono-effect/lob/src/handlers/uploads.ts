import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CmpIdSchema,
  UploadWritableSchema,
  UplIdSchema,
  UploadUpdatableSchema,
  ExIdSchema,
} from '../components'

export const uploadsHandler = new Hono()
  .get(
    '/uploads',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ campaignId: Schema.optionalKey(CmpIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/uploads', sValidator('json', Schema.toStandardSchemaV1(UploadWritableSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/uploads/:upl_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/uploads/:upl_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/uploads/:upl_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(UploadUpdatableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/:upl_id/file',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/:upl_id/exports',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['all', 'failures', 'successes'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:upl_id/report',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['Validated', 'Failed', 'Processing'])),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [10] }),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:upl_id/exports/:ex_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema, ex_id: ExIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
