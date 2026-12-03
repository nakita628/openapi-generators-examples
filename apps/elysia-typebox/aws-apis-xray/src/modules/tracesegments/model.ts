import { t, type UnwrapSchema } from 'elysia'
import { TraceSegmentDocumentSchema } from '../../components/schemas'

export const TracesegmentsModel = {
  PutTraceSegmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutTraceSegmentsBody: t.Object({
    TraceSegmentDocuments: t.Array(TraceSegmentDocumentSchema, {
      description:
        'A string containing a JSON document defining one or more segments or subsegments.',
    }),
  }),
} as const

export type TracesegmentsModel = {
  [k in keyof typeof TracesegmentsModel]: UnwrapSchema<(typeof TracesegmentsModel)[k]>
}
