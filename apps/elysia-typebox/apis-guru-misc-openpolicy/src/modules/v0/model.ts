import { t, type UnwrapSchema } from 'elysia'
import {
  _200ExplanationsSchema,
  _200MetricsSchema,
  _200ProvenanceSchema,
  _200ResultSchema,
} from '../../components/schemas'

export const V0Model = {
  getDocumentWithWebHookParams: t.Object({ path: t.String() }),
  getDocumentWithWebHookQuery: t.Object({ pretty: t.Optional(t.Boolean()) }),
  getDocumentWithWebHookResponse200: t.Intersect([
    _200ResultSchema,
    _200ProvenanceSchema,
    _200MetricsSchema,
    _200ExplanationsSchema,
  ]),
} as const

export type V0Model = { [k in keyof typeof V0Model]: UnwrapSchema<(typeof V0Model)[k]> }
