import { t, type UnwrapSchema } from 'elysia'

export const PredictionsModel = {
  getPredictionsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
    sortBy: t.Optional(t.String()),
    order: t.Optional(t.String()),
  }),
  postPredictionsHeaders: t.Object({ 'content-type': t.String() }),
} as const

export type PredictionsModel = {
  [k in keyof typeof PredictionsModel]: UnwrapSchema<(typeof PredictionsModel)[k]>
}
