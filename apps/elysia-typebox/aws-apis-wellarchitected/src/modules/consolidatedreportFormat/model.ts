import { t, type UnwrapSchema } from 'elysia'

export const ConsolidatedreportFormatModel = {
  GetConsolidatedReportQuery: t.Object({
    Format: t.UnionEnum(['PDF', 'JSON'], { default: undefined }),
    IncludeSharedResources: t.Optional(t.Boolean()),
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 15 })),
  }),
  GetConsolidatedReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ConsolidatedreportFormatModel = {
  [k in keyof typeof ConsolidatedreportFormatModel]: UnwrapSchema<
    (typeof ConsolidatedreportFormatModel)[k]
  >
}
