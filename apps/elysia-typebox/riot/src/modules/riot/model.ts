import { t, type UnwrapSchema } from 'elysia'

export const RiotModel = {
  accountV1GetByPuuidParams: t.Object({ puuid: t.String() }),
  accountV1GetByRiotIdParams: t.Object({ tagLine: t.String(), gameName: t.String() }),
  accountV1GetActiveShardParams: t.Object({
    game: t.UnionEnum(['val', 'lor', '2xko'], { default: undefined }),
    puuid: t.String(),
  }),
  accountV1GetActiveRegionParams: t.Object({
    puuid: t.String(),
    game: t.UnionEnum(['lol', 'tft'], { default: undefined }),
  }),
} as const

export type RiotModel = { [k in keyof typeof RiotModel]: UnwrapSchema<(typeof RiotModel)[k]> }
