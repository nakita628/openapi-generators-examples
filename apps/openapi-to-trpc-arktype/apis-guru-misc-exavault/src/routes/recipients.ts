import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ShareRecipientsResponseSchema } from '../components'

const t = initTRPC.create()

export const recipientsRouter = t.router({
  postRecipientsSharesInvitesShareId: t.procedure
    .input(
      type({
        shareId: 'number.integer',
        'recipientId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('ID number of recipient to send a new invitation to.'),
      }),
    )
    .output(ShareRecipientsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
