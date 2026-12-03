import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetMFADeviceRouter = t.router({
  getActionGetMFADevice: t.procedure
    .input(
      type({
        SerialNumber: type('string')
          .and(/[\w+=\/:,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'UserName?': type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Action: "'GetMFADevice'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetMFADevice: t.procedure
    .input(type({ Action: "'GetMFADevice'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
