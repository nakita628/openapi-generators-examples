import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartGiftcardAddJsonRouter = t.router({
  postCartGiftcardAddJson: t.procedure
    .input(
      type({
        amount: 'number',
        'code?': 'string',
        'owner_email?': 'string',
        'recipient_email?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'code?': 'string', 'id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
