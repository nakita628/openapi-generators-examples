import { t, type UnwrapSchema } from 'elysia'
import { AllocationListStubSchema } from '../../components/schemas'

export const AllocationsModel = {
  GetAllocationsQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
    resources: t.Optional(t.Boolean()),
    task_states: t.Optional(t.Boolean()),
  }),
  GetAllocationsHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetAllocationsResponse200: t.Array(AllocationListStubSchema),
} as const

export type AllocationsModel = {
  [k in keyof typeof AllocationsModel]: UnwrapSchema<(typeof AllocationsModel)[k]>
}
