import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const deleteWebhookRouter = t.router({
  postDeleteWebhook: t.procedure
    .input(
      type({
        'drop_pending_updates?': type('boolean').describe(
          'Pass *True* to drop all pending updates',
        ),
      }),
    )
    .output(type({ ok: 'boolean', result: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
