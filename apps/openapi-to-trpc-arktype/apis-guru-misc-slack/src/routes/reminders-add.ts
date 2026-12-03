import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

const t = initTRPC.create()

export const remindersAddRouter = t.router({
  postRemindersAdd: t.procedure
    .output(
      type({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema, '+': 'reject' }).describe(
        'Schema for successful response from reminders.add method',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
