import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const smsRouter = t.router({
  postSms: t.procedure
    .input(
      type({
        text: 'string',
        to: 'string',
        'from?': 'string',
        'foreign_id?': type('string').and(/^[A-Z|a-z|0-9|.|\-|_|@]+/),
        'label?': type('string').and(/^[A-Z|a-z|0-9|.|\-|_|@]+/),
        'udh?': 'string',
        'delay?': 'string',
        'debug?': '1 | 0',
        'no_reload?': '1 | 0',
        'unicode?': '1 | 0',
        'flash?': '1 | 0',
        'utf8?': '1 | 0',
        'details?': '1 | 0',
        'return_msg_id?': '1 | 0',
        'json?': '1 | 0',
        'performance_tracking?': '1 | 0',
      }),
    )
    .output(
      type({
        'balance?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'debug?': 'string',
        'messages?': type(
          type({
            'encoding?': 'string',
            'error?': 'string',
            'error_text?': 'string',
            'id?': 'string',
            'messages?': 'string[]',
            'parts?': 'number.integer',
            'price?': 'number.integer',
            'recipient?': 'string',
            'sender?': 'string',
            'success?': 'boolean',
            'text?': 'string',
          }),
        ).array(),
        'sms_type?': "'economy' | 'direct'",
        'success?': 'string',
        'total_price?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
