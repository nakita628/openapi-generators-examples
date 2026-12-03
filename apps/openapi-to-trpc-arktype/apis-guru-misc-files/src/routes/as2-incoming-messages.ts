import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { As2IncomingMessageEntitySchema } from '../components'

const t = initTRPC.create()

export const as2IncomingMessagesRouter = t.router({
  getAs2IncomingMessages: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        'as2_partner_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(As2IncomingMessageEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
