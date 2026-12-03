import { t, type UnwrapSchema } from 'elysia'
import { EvaluationSchema } from '../../components/schemas'

export const EvaluationsModel = {
  GetEvaluationsQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetEvaluationsHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetEvaluationsResponse200: t.Array(EvaluationSchema),
} as const

export type EvaluationsModel = {
  [k in keyof typeof EvaluationsModel]: UnwrapSchema<(typeof EvaluationsModel)[k]>
}
