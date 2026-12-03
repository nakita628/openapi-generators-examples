import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LorDeckV1DeckDtoSchema,
  LorDeckV1NewDeckDtoSchema,
  LorInventoryV1CardDtoSchema,
  LorMatchV1MatchDtoSchema,
  LorRankedV1LeaderboardDtoSchema,
  LorStatusV1PlatformDataDtoSchema,
} from '../components'

const t = initTRPC.create()

export const lorRouter = t.router({
  getLorDeckV1DecksMe: t.procedure.output(type(LorDeckV1DeckDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLorDeckV1DecksMe: t.procedure
    .input(LorDeckV1NewDeckDtoSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLorInventoryV1CardsMe: t.procedure
    .output(type(LorInventoryV1CardDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLorMatchV1MatchesByPuuidPuuidIds: t.procedure
    .input(type({ puuid: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLorMatchV1MatchesMatchId: t.procedure
    .input(type({ matchId: 'string' }))
    .output(LorMatchV1MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLorRankedV1Leaderboards: t.procedure.output(LorRankedV1LeaderboardDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLorStatusV1PlatformData: t.procedure.output(LorStatusV1PlatformDataDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
