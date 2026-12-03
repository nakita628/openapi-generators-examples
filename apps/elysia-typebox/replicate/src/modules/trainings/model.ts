import { t, type UnwrapSchema } from 'elysia'
import { SchemasTrainingResponseSchema } from '../../components/schemas'

export const TrainingsModel = {
  trainingsListResponse200: t.Object({
    next: t.Optional(
      t.Union([t.String({ description: 'URL to the next page of results' }), t.Null()]),
    ),
    previous: t.Optional(
      t.Union([t.String({ description: 'URL to the previous page of results' }), t.Null()]),
    ),
    results: t.Optional(t.Array(SchemasTrainingResponseSchema)),
  }),
  trainingsGetParams: t.Object({ training_id: t.String() }),
  trainingsCancelParams: t.Object({ training_id: t.String() }),
} as const

export type TrainingsModel = {
  [k in keyof typeof TrainingsModel]: UnwrapSchema<(typeof TrainingsModel)[k]>
}
