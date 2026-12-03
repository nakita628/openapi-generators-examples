import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionEnableMFADeviceRouter = t.router({
  getActionEnableMFADevice: t.procedure
    .input(
      type({
        UserName: type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        SerialNumber: type('string')
          .and(/[\w+=\/:,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        AuthenticationCode1: type('string')
          .and(/[\d]+/)
          .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters')),
        AuthenticationCode2: type('string')
          .and(/[\d]+/)
          .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters')),
        Action: "'EnableMFADevice'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableMFADevice: t.procedure
    .input(type({ Action: "'EnableMFADevice'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
