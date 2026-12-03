import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const svgconvertRouter = t.router({
  postSvgconvert: t.procedure
    .output(type({ 'blob_name?': 'string', 'blob_url?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
