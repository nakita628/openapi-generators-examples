import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const customerUpdateJsonRouter = t.router({
  putCustomerUpdateJson: t.procedure
    .input(
      type({
        id: 'string',
        'group_id?': 'string',
        'group_ids?': 'string',
        'first_name?': 'string',
        'last_name?': 'string',
        'news_letter_subscription?': 'boolean',
        'tags?': 'string',
        'address_book_id_{x}?': 'string',
        'address_book_first_name_{x}?': 'string',
        'address_book_last_name_{x}?': 'string',
        'address_book_company_{x}?': 'string',
        'address_book_phone_{x}?': 'string',
        'address_book_address1_{x}?': 'string',
        'address_book_address2_{x}?': 'string',
        'address_book_city_{x}?': 'string',
        'address_book_country_{x}?': 'string',
        'address_book_state_{x}?': 'string',
        'address_book_postcode_{x}?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'updated?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
