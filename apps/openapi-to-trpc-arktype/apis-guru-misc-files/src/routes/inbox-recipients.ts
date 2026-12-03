import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InboxRecipientEntitySchema } from '../components'

const t = initTRPC.create()

export const inboxRecipientsRouter = t.router({
  getInboxRecipients: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        inbox_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(InboxRecipientEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxRecipients: t.procedure.output(InboxRecipientEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
