import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  putWebhooksFirehose: t.procedure
    .input(
      type({
        'secret?': type('string').describe(
          'A cryptographically secure secret, generated and provided by your client',
        ),
        'url?': type('string').describe(
          'The HTTPS url to which Enode should POST the event payload when a watched property changes',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksFirehoseTest: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
