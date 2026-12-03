import { t, type UnwrapSchema } from 'elysia'

export const TeamsModel = {
  getChannelTeamsQuery: t.Object({ broadcaster_id: t.String() }),
  getTeamsQuery: t.Object({ name: t.Optional(t.String()), id: t.Optional(t.String()) }),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
