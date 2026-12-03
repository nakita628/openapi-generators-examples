import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionSetSMSAttributesRouter = t.router({
  getActionSetSMSAttributes: t.procedure
    .input(
      type({
        attributes: type({ '[string]': StringSchema }),
        Action: "'SetSMSAttributes'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSMSAttributes: t.procedure
    .input(type({ Action: "'SetSMSAttributes'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
