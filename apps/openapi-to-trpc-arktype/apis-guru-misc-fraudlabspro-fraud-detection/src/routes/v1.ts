import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1OrderFeedback: t.procedure
    .input(
      type({
        id: 'string',
        key: 'string',
        'format?': "'json' | 'xml'",
        action: "'APPROVE' | 'REJECT' | 'REJECT_BLACKLIST'",
        'notes?': 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderScreen: t.procedure
    .input(
      type({
        ip: 'string',
        key: 'string',
        'format?': "'json' | 'xml'",
        'last_name?': 'string',
        'first_name?': 'string',
        'bill_addr?': 'string',
        'bill_city?': 'string',
        'bill_state?': 'string',
        'bill_country?': 'string',
        'bill_zip_code?': 'string',
        'ship_addr?': 'string',
        'ship_city?': 'string',
        'ship_state?': 'string',
        'ship_country?': 'string',
        'ship_zip_code?': 'string',
        'email_domain?': 'string',
        'user_phone?': 'string',
        'email?': 'string',
        'email_hash?': 'string',
        'username_hash?': 'string',
        'password_hash?': 'string',
        'bin_no?': 'string',
        'card_hash?': 'string',
        'avs_result?': 'string',
        'cvv_result?': 'string',
        'user_order_id?': 'string',
        'user_order_memo?': 'string',
        'amount?': 'number',
        'quantity?': 'number.integer',
        'currency?': 'string',
        'department?': 'string',
        'payment_mode?': 'string',
        'flp_checksum?': 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
