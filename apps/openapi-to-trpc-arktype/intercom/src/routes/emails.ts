import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmailListSchema, EmailSettingSchema } from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  getEmails: t.procedure.output(EmailListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmailsId: t.procedure
    .input(type({ id: 'string' }))
    .output(EmailSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
