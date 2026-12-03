import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVirtualMFADeviceRouter = t.router({
  getActionCreateVirtualMFADevice: t.procedure
    .input(
      type({
        'Path?': type('string')
          .and(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        VirtualMFADeviceName: type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'Tags?': type(type(TagSchema).array()).and(type('unknown[] <= 50')),
        Action: "'CreateVirtualMFADevice'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVirtualMFADevice: t.procedure
    .input(type({ Action: "'CreateVirtualMFADevice'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
