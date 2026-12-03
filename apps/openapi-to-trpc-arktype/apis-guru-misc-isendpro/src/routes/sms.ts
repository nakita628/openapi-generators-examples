import { initTRPC, TRPCError } from '@trpc/server'
import { SMSReponseSchema, SmsUniqueRequestSchema } from '../components'

const t = initTRPC.create()

export const smsRouter = t.router({
  postSms: t.procedure
    .input(SmsUniqueRequestSchema)
    .output(SMSReponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
