import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const remindersCompleteRouter = t.router({
  postRemindersComplete: t.procedure
    .output(
      type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response from reminders.complete method',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
