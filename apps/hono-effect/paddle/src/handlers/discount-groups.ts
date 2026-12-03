import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { DiscountGroupCreateSchema, DiscountGroupUpdateSchema } from '../components'

export const discountGroupsHandler = new Hono()
  .get(
    '/discount-groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/discount-groups',
    sValidator('json', Schema.toStandardSchemaV1(DiscountGroupCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discount-groups/:discount_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          discount_group_id: Schema.String.check(Schema.isPattern(/^dsg_[a-z\d]{26}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/discount-groups/:discount_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          discount_group_id: Schema.String.check(Schema.isPattern(/^dsg_[a-z\d]{26}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DiscountGroupUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
