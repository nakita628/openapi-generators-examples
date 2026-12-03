import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionTagMFADeviceRouter = t.router({
  getActionTagMFADevice: t.procedure
    .input(
      type({
        SerialNumber: type('string')
          .and(/[\w+=\/:,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        Tags: type(type(TagSchema).array()).and(type('unknown[] <= 50')),
        Action: "'TagMFADevice'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTagMFADevice: t.procedure
    .input(type({ Action: "'TagMFADevice'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
