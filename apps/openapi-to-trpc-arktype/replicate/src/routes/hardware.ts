import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const hardwareRouter = t.router({
  getHardware: t.procedure
    .output(
      type(
        type({
          'name?': type('string').describe('The name of the hardware.'),
          'sku?': type('string').describe('The SKU of the hardware.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
