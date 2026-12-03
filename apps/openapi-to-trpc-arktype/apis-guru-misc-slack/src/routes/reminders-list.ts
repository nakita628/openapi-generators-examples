import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsReminderSchema } from '../components'

const t = initTRPC.create()

export const remindersListRouter = t.router({
  getRemindersList: t.procedure
    .input(type({ 'token?': 'string' }))
    .output(
      type({
        ok: DefsOkTrueSchema,
        reminders: type(ObjsReminderSchema).array(),
        '+': 'reject',
      }).describe('Schema for successful response from reminders.list method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
