import { t, type UnwrapSchema } from 'elysia'
import { AllocationListStubSchema } from '../../components/schemas'

export const EvaluationModel = {
  GetEvaluationParams: t.Object({ evalID: t.String() }),
  GetEvaluationQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetEvaluationHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetEvaluationAllocationsParams: t.Object({ evalID: t.String() }),
  GetEvaluationAllocationsQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetEvaluationAllocationsHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetEvaluationAllocationsResponse200: t.Array(AllocationListStubSchema),
} as const

export type EvaluationModel = {
  [k in keyof typeof EvaluationModel]: UnwrapSchema<(typeof EvaluationModel)[k]>
}
