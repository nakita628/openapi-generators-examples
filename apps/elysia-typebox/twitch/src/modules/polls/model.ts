import { t, type UnwrapSchema } from 'elysia'

export const PollsModel = {
  getPollsQuery: t.Object({
    broadcaster_id: t.String(),
    id: t.Optional(t.Array(t.String())),
    first: t.Optional(t.String()),
    after: t.Optional(t.String()),
  }),
} as const

export type PollsModel = { [k in keyof typeof PollsModel]: UnwrapSchema<(typeof PollsModel)[k]> }
