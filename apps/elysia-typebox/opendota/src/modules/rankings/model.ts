import { t, type UnwrapSchema } from 'elysia'

export const RankingsModel = { get_rankingsQuery: t.Object({ hero_id: t.String() }) } as const

export type RankingsModel = {
  [k in keyof typeof RankingsModel]: UnwrapSchema<(typeof RankingsModel)[k]>
}
