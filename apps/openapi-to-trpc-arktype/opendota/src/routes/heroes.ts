import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  HeroDurationsResponseSchema,
  HeroItemPopularityResponseSchema,
  HeroMatchupsResponseSchema,
  HeroObjectResponseSchema,
  HeroPlayersResponseSchema,
  MatchObjectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const heroesRouter = t.router({
  getHeroes: t.procedure.output(type(HeroObjectResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHeroesHeroIdMatches: t.procedure
    .input(type({ hero_id: 'number.integer' }))
    .output(type(MatchObjectResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdMatchups: t.procedure
    .input(type({ hero_id: 'number.integer' }))
    .output(type(HeroMatchupsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdDurations: t.procedure
    .input(type({ hero_id: 'number.integer' }))
    .output(type(HeroDurationsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdPlayers: t.procedure
    .input(type({ hero_id: 'number.integer' }))
    .output(type(HeroPlayersResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdItemPopularity: t.procedure
    .input(type({ hero_id: 'number.integer' }))
    .output(HeroItemPopularityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
