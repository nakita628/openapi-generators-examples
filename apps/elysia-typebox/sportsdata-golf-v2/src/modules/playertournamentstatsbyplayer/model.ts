import { t, type UnwrapSchema } from 'elysia'

export const PlayertournamentstatsbyplayerModel = {
  PlayerTournamentStatsByPlayerParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    tournamentid: t.String(),
    playerid: t.String(),
  }),
} as const

export type PlayertournamentstatsbyplayerModel = {
  [k in keyof typeof PlayertournamentstatsbyplayerModel]: UnwrapSchema<
    (typeof PlayertournamentstatsbyplayerModel)[k]
  >
}
