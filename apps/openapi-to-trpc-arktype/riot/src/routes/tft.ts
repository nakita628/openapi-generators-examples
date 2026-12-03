import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TftLeagueV1LeagueEntryDTOSchema,
  TftLeagueV1LeagueListDTOSchema,
  TftLeagueV1TopRatedLadderEntryDtoSchema,
  TftMatchV1MatchDtoSchema,
  TftStatusV1PlatformDataDtoSchema,
  TftSummonerV1SummonerDTOSchema,
} from '../components'

const t = initTRPC.create()

export const tftRouter = t.router({
  getTftLeagueV1ByPuuidPuuid: t.procedure
    .input(type({ puuid: 'string' }))
    .output(type(TftLeagueV1LeagueEntryDTOSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1Challenger: t.procedure
    .input(type({ 'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'" }))
    .output(TftLeagueV1LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1EntriesTierDivision: t.procedure
    .input(
      type({
        tier: "'DIAMOND' | 'EMERALD' | 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE' | 'IRON'",
        division: "'I' | 'II' | 'III' | 'IV'",
        'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'",
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(TftLeagueV1LeagueEntryDTOSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1Grandmaster: t.procedure
    .input(type({ 'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'" }))
    .output(TftLeagueV1LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1Master: t.procedure
    .input(type({ 'queue?': "'RANKED_TFT' | 'RANKED_TFT_DOUBLE_UP'" }))
    .output(TftLeagueV1LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1RatedLaddersQueueTop: t.procedure
    .input(type({ queue: "'RANKED_TFT_TURBO'" }))
    .output(type(TftLeagueV1TopRatedLadderEntryDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftMatchV1MatchesByPuuidPuuidIds: t.procedure
    .input(
      type({
        puuid: 'string',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'endTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftMatchV1MatchesMatchId: t.procedure
    .input(type({ matchId: 'string' }))
    .output(TftMatchV1MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftStatusV1PlatformData: t.procedure.output(TftStatusV1PlatformDataDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTftSummonerV1SummonersByPuuidEncryptedPUUID: t.procedure
    .input(type({ encryptedPUUID: 'string' }))
    .output(TftSummonerV1SummonerDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftSummonerV1SummonersMe: t.procedure.output(TftSummonerV1SummonerDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
