import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AboutSchema } from '../components'

const t = initTRPC.create()

export const aboutRouter = t.router({
  getAbout: t.procedure
    .input(type({ 'outputFormat?': 'string' }))
    .output(AboutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
