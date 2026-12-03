import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const URLDecodeRouter = t.router({
  postURLDecode: t.procedure
    .input(type({ source: type('string').describe('Encoded string variable or text value') }))
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
