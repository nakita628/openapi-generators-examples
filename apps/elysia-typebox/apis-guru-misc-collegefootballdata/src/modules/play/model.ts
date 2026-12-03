import { t, type UnwrapSchema } from 'elysia'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../../components/schemas'

export const PlayModel = {
  getPlayStatTypesResponse200: t.Array(PlayStatTypeSchema),
  getPlayStatsQuery: t.Object({
    year: t.Optional(t.Integer({ minimum: 2013, maximum: 9007199254740991 })),
    week: t.Optional(t.Integer({ minimum: 1, maximum: 16 })),
    team: t.Optional(t.String()),
    gameId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    athleteId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    statTypeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    seasonType: t.Optional(t.String()),
    conference: t.Optional(t.String()),
  }),
  getPlayStatsResponse200: t.Array(PlayStatSchema),
  getPlayTypesResponse200: t.Array(PlayTypeSchema),
} as const

export type PlayModel = { [k in keyof typeof PlayModel]: UnwrapSchema<(typeof PlayModel)[k]> }
