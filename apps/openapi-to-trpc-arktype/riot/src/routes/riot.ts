import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountV1AccountDtoSchema,
  AccountV1AccountRegionDTOSchema,
  AccountV1ActiveShardDtoSchema,
} from '../components'

const t = initTRPC.create()

export const riotRouter = t.router({
  getRiotAccountV1AccountsByPuuidPuuid: t.procedure
    .input(type({ puuid: 'string' }))
    .output(AccountV1AccountDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1AccountsByRiotIdGameNameTagLine: t.procedure
    .input(type({ tagLine: 'string', gameName: 'string' }))
    .output(AccountV1AccountDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1AccountsMe: t.procedure.output(AccountV1AccountDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRiotAccountV1ActiveShardsByGameGameByPuuidPuuid: t.procedure
    .input(type({ game: "'val' | 'lor' | '2xko'", puuid: 'string' }))
    .output(AccountV1ActiveShardDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1RegionByGameGameByPuuidPuuid: t.procedure
    .input(type({ puuid: 'string', game: "'lol' | 'tft'" }))
    .output(AccountV1AccountRegionDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
