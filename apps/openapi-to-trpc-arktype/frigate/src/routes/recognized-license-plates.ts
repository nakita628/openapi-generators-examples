import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const recognizedLicensePlatesRouter = t.router({
  getRecognizedLicensePlates: t.procedure
    .input(type({ 'split_joined?': 'number.integer | null' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
