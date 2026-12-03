import { t, type UnwrapSchema } from 'elysia'
import { TraceIdSchema } from '../../components/schemas'

export const TracesModel = {
  BatchGetTracesQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  BatchGetTracesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetTracesBody: t.Object({
    TraceIds: t.Array(TraceIdSchema, {
      description: 'Specify the trace IDs of requests for which to retrieve segments.',
    }),
    NextToken: t.Optional(t.String({ description: 'Pagination token.' })),
  }),
} as const

export type TracesModel = { [k in keyof typeof TracesModel]: UnwrapSchema<(typeof TracesModel)[k]> }
