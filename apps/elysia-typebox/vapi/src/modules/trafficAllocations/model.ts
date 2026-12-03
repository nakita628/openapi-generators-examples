import { t, type UnwrapSchema } from 'elysia'
import {
  AssistantManagedConflictResponseDTOSchema,
  TrafficAllocationStaleConflictResponseDTOSchema,
} from '../../components/schemas'

export const TrafficAllocationsModel = {
  TrafficAllocationController_findAllPaginatedQuery: t.Object({
    assistantId: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    sortOrder: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
  }),
  TrafficAllocationController_createResponse409: t.Union([
    TrafficAllocationStaleConflictResponseDTOSchema,
    AssistantManagedConflictResponseDTOSchema,
  ]),
  TrafficAllocationController_latestGetQuery: t.Object({ assistantId: t.String() }),
  TrafficAllocationController_metricsGetQuery: t.Object({
    assistantId: t.String(),
    from: t.Date(),
    to: t.Date(),
    bucket: t.Optional(t.UnionEnum(['hour', 'day'], { default: undefined })),
    structuredOutputIds: t.Optional(t.Array(t.Unknown(), { maxItems: 5 })),
  }),
  TrafficAllocationController_findOneParams: t.Object({ id: t.String() }),
} as const

export type TrafficAllocationsModel = {
  [k in keyof typeof TrafficAllocationsModel]: UnwrapSchema<(typeof TrafficAllocationsModel)[k]>
}
