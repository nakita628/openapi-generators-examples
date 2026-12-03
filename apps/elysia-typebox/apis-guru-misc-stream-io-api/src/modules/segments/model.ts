import { t, type UnwrapSchema } from 'elysia'
import { QuerySegmentsRequestSchema } from '../../components/schemas'

export const SegmentsModel = {
  QuerySegmentsQuery: t.Object({ payload: t.Optional(QuerySegmentsRequestSchema) }),
  UpdateSegmentParams: t.Object({ id: t.String({ writeOnly: true }) }),
  DeleteSegmentParams: t.Object({ id: t.String({ writeOnly: true }) }),
} as const

export type SegmentsModel = {
  [k in keyof typeof SegmentsModel]: UnwrapSchema<(typeof SegmentsModel)[k]>
}
