import { t, type UnwrapSchema } from 'elysia'
import { TraceIdSchema } from '../../components/schemas'

export const TracegraphModel = {
  GetTraceGraphQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  GetTraceGraphHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetTraceGraphBody: t.Object({
    TraceIds: t.Array(TraceIdSchema, {
      description: 'Trace IDs of requests for which to generate a service graph.',
    }),
    NextToken: t.Optional(t.String({ description: 'Pagination token.' })),
  }),
} as const

export type TracegraphModel = {
  [k in keyof typeof TracegraphModel]: UnwrapSchema<(typeof TracegraphModel)[k]>
}
