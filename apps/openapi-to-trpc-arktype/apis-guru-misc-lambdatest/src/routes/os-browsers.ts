import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OsBrowsersSchema } from '../components'

const t = initTRPC.create()

export const osBrowsersRouter = t.router({
  getOsBrowsers: t.procedure
    .input(type({ 'os?': 'string' }))
    .output(OsBrowsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
