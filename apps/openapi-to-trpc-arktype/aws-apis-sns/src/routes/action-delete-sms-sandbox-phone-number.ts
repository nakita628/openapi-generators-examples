import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteSMSSandboxPhoneNumberRouter = t.router({
  getActionDeleteSMSSandboxPhoneNumber: t.procedure
    .input(
      type({
        PhoneNumber: type('string')
          .and(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        Action: "'DeleteSMSSandboxPhoneNumber'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSMSSandboxPhoneNumber: t.procedure
    .input(type({ Action: "'DeleteSMSSandboxPhoneNumber'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
