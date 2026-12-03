import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const deviceRouter = t.router({
  getDeviceDeviceArn: t.procedure
    .input(
      type({
        deviceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(GetDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
