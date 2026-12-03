import { t, type UnwrapSchema } from 'elysia'
import {
  TftLeagueV1LeagueEntryDTOSchema,
  TftLeagueV1TopRatedLadderEntryDtoSchema,
} from '../../components/schemas'

export const TftModel = {
  tftLeagueV1GetLeagueEntriesByPUUIDParams: t.Object({ puuid: t.String() }),
  tftLeagueV1GetLeagueEntriesByPUUIDResponse200: t.Array(TftLeagueV1LeagueEntryDTOSchema),
  tftLeagueV1GetChallengerLeagueQuery: t.Object({
    queue: t.Optional(t.UnionEnum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'], { default: undefined })),
  }),
  tftLeagueV1GetLeagueEntriesParams: t.Object({
    tier: t.UnionEnum(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON'], {
      default: undefined,
    }),
    division: t.UnionEnum(['I', 'II', 'III', 'IV'], { default: undefined }),
  }),
  tftLeagueV1GetLeagueEntriesQuery: t.Object({
    queue: t.Optional(t.UnionEnum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'], { default: undefined })),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  tftLeagueV1GetLeagueEntriesResponse200: t.Array(TftLeagueV1LeagueEntryDTOSchema),
  tftLeagueV1GetGrandmasterLeagueQuery: t.Object({
    queue: t.Optional(t.UnionEnum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'], { default: undefined })),
  }),
  tftLeagueV1GetMasterLeagueQuery: t.Object({
    queue: t.Optional(t.UnionEnum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'], { default: undefined })),
  }),
  tftLeagueV1GetTopRatedLadderParams: t.Object({ queue: t.Literal('RANKED_TFT_TURBO') }),
  tftLeagueV1GetTopRatedLadderResponse200: t.Array(TftLeagueV1TopRatedLadderEntryDtoSchema),
  tftMatchV1GetMatchIdsByPUUIDParams: t.Object({ puuid: t.String() }),
  tftMatchV1GetMatchIdsByPUUIDQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  tftMatchV1GetMatchIdsByPUUIDResponse200: t.Array(t.String()),
  tftMatchV1GetMatchParams: t.Object({ matchId: t.String() }),
  tftSummonerV1GetByPUUIDParams: t.Object({ encryptedPUUID: t.String() }),
} as const

export type TftModel = { [k in keyof typeof TftModel]: UnwrapSchema<(typeof TftModel)[k]> }
