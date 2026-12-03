import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const productOptionAddJsonRouter = t.router({
  postProductOptionAddJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          type: Schema.Literals([
            'option_type_select',
            'option_type_text',
            'option_type_radio',
            'option_type_checkbox',
            'option_type_textarea',
            'option_type_readonly',
            'option_type_multiselect',
            'option_type_multicheckbox',
            'option_type_file',
            'option_type_date',
            'option_type_datetime',
            'option_type_time',
          ]),
          product_id: Schema.optionalKey(Schema.String),
          default_option_value: Schema.optionalKey(Schema.String),
          option_values: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          avail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_order: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          clear_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              option_id: Schema.optionalKey(Schema.String),
              product_option_id: Schema.optionalKey(Schema.String),
            }),
          ),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
