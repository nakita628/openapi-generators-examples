import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionVerifySMSSandboxPhoneNumberRouter = t.router({
  getActionVerifySMSSandboxPhoneNumber: t.procedure
    .input(
      type({
        PhoneNumber: type('string')
          .and(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        OneTimePassword: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
          .describe(
            'String of Origination/Destination address including phone numbers and email addresses',
          ),
        Action: "'VerifySMSSandboxPhoneNumber'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifySMSSandboxPhoneNumber: t.procedure
    .input(type({ Action: "'VerifySMSSandboxPhoneNumber'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
