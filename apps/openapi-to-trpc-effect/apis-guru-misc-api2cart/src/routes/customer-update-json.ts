import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const customerUpdateJsonRouter = t.router({
  putCustomerUpdateJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          group_id: Schema.optionalKey(Schema.String),
          group_ids: Schema.optionalKey(Schema.String),
          first_name: Schema.optionalKey(Schema.String),
          last_name: Schema.optionalKey(Schema.String),
          news_letter_subscription: Schema.optionalKey(Schema.Boolean),
          tags: Schema.optionalKey(Schema.String),
          'address_book_id_{x}': Schema.optionalKey(Schema.String),
          'address_book_first_name_{x}': Schema.optionalKey(Schema.String),
          'address_book_last_name_{x}': Schema.optionalKey(Schema.String),
          'address_book_company_{x}': Schema.optionalKey(Schema.String),
          'address_book_phone_{x}': Schema.optionalKey(Schema.String),
          'address_book_address1_{x}': Schema.optionalKey(Schema.String),
          'address_book_address2_{x}': Schema.optionalKey(Schema.String),
          'address_book_city_{x}': Schema.optionalKey(Schema.String),
          'address_book_country_{x}': Schema.optionalKey(Schema.String),
          'address_book_state_{x}': Schema.optionalKey(Schema.String),
          'address_book_postcode_{x}': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Struct({ updated: Schema.optionalKey(Schema.String) })),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
