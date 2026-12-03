import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateEmailInputSchema, EmailSchema } from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  postEmails: t.procedure
    .input(CreateEmailInputSchema)
    .output(EmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(EmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailsId: t.procedure
    .input(type({ id: 'string.uuid', 'default?': 'boolean' }))
    .output(EmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
