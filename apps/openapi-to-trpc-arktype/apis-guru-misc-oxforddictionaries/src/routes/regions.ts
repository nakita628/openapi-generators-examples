import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RegionsSchema } from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegionsSourceLanguage: t.procedure
    .input(type({ source_language: "'en'" }))
    .output(RegionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
