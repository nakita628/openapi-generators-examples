import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const illustratorsRouter = t.router({
  getIllustrators: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIllustratorsIllustrator: t.procedure
    .input(type({ illustrator: 'string' }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
