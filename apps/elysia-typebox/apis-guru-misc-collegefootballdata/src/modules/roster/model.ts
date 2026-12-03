import { t, type UnwrapSchema } from 'elysia'
import { PlayerSchema } from '../../components/schemas'

export const RosterModel = {
  getRosterQuery: t.Object({
    team: t.Optional(t.String()),
    year: t.Optional(t.Integer({ minimum: 2009, maximum: 9007199254740991 })),
  }),
  getRosterResponse200: t.Array(PlayerSchema),
} as const

export type RosterModel = { [k in keyof typeof RosterModel]: UnwrapSchema<(typeof RosterModel)[k]> }
