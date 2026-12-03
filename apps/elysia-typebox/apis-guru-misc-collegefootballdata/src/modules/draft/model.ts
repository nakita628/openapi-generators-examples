import { t, type UnwrapSchema } from 'elysia'
import { DraftPickSchema, DraftPositionSchema, DraftTeamSchema } from '../../components/schemas'

export const DraftModel = {
  getDraftPicksQuery: t.Object({
    year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    nflTeam: t.Optional(t.String()),
    college: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    position: t.Optional(t.String()),
  }),
  getDraftPicksResponse200: t.Array(DraftPickSchema),
  getNFLPositionsResponse200: t.Array(DraftPositionSchema),
  getNFLTeamsResponse200: t.Array(DraftTeamSchema),
} as const

export type DraftModel = { [k in keyof typeof DraftModel]: UnwrapSchema<(typeof DraftModel)[k]> }
