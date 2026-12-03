import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const attributeAddJsonRouter = t.router({
  postAttributeAddJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals([
            'text',
            'select',
            'textarea',
            'date',
            'price',
            'multiselect',
            'boolean',
          ]),
          code: Schema.optionalKey(Schema.String),
          name: Schema.String,
          store_id: Schema.optionalKey(Schema.String),
          lang_id: Schema.optionalKey(Schema.String),
          visible: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          position: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          attribute_group_id: Schema.optionalKey(Schema.String),
          is_global: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Store'))),
          is_searchable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          is_filterable: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('No'))),
          is_comparable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          is_html_allowed_on_front: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          is_filterable_in_search: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          is_configurable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          is_visible_in_advanced_search: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          is_used_for_promo_rules: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          used_in_product_listing: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          used_for_sort_by: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          apply_to: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all_types'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
