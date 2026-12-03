import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

const t = initTRPC.create()

export const remindersInfoRouter = t.router({
  getRemindersInfo: t.procedure
    .input(type({ 'token?': 'string', 'reminder?': 'string' }))
    .output(
      type({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema, '+': 'reject' }).describe(
        'Schema for successful response from reminders.info method',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
