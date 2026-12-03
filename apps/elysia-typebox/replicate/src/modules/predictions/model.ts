import { t, type UnwrapSchema } from 'elysia'
import { SchemasPredictionResponseSchema } from '../../components/schemas'

export const PredictionsModel = {
  predictionsListQuery: t.Object({
    created_after: t.Optional(t.Date({ example: '2025-01-01T00:00:00Z' })),
    created_before: t.Optional(t.Date({ example: '2025-02-01T00:00:00Z' })),
    source: t.Optional(t.Literal('web')),
  }),
  predictionsListResponse200: t.Object({
    next: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    previous: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    results: t.Optional(t.Array(SchemasPredictionResponseSchema)),
  }),
  predictionsCreateHeaders: t.Object({
    prefer: t.Optional(t.String({ pattern: '^wait(=([1-9]|[1-9][0-9]|60))?$', example: 'wait=5' })),
    'cancel-after': t.Optional(t.String({ example: '5m' })),
  }),
  predictionsGetParams: t.Object({ prediction_id: t.String() }),
  predictionsCancelParams: t.Object({ prediction_id: t.String() }),
} as const

export type PredictionsModel = {
  [k in keyof typeof PredictionsModel]: UnwrapSchema<(typeof PredictionsModel)[k]>
}
