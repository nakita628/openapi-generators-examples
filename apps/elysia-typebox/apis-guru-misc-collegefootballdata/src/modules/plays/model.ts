import { t, type UnwrapSchema } from 'elysia'
import { PlaySchema } from '../../components/schemas'

export const PlaysModel = {
  getPlaysQuery: t.Object({
    seasonType: t.Optional(t.String({ default: 'regular' })),
    year: t.Integer({ minimum: 2001, maximum: 9007199254740991 }),
    week: t.Integer({ minimum: 1, maximum: 16 }),
    team: t.Optional(t.String()),
    offense: t.Optional(t.String()),
    defense: t.Optional(t.String()),
    conference: t.Optional(t.String()),
    offenseConference: t.Optional(t.String()),
    defenseConference: t.Optional(t.String()),
    playType: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    classification: t.Optional(t.String()),
  }),
  getPlaysResponse200: t.Array(PlaySchema),
} as const

export type PlaysModel = { [k in keyof typeof PlaysModel]: UnwrapSchema<(typeof PlaysModel)[k]> }
