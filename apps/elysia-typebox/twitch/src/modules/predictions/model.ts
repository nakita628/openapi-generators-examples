import { t, type UnwrapSchema } from 'elysia'

export const PredictionsModel = {
  getPredictionsQuery: t.Object({
    broadcaster_id: t.String(),
    id: t.Optional(t.Array(t.String())),
    first: t.Optional(t.String()),
    after: t.Optional(t.String()),
  }),
} as const

export type PredictionsModel = {
  [k in keyof typeof PredictionsModel]: UnwrapSchema<(typeof PredictionsModel)[k]>
}
