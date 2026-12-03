import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HeroStatsResponseSchema } from '../components'

const t = initTRPC.create()

export const heroStatsRouter = t.router({
  getHeroStats: t.procedure.output(type(HeroStatsResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
