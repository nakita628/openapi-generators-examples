import { t, type UnwrapSchema } from 'elysia'
import { DocumentInsightSchema } from '../../components/schemas'

export const DocumentsInsightsModel = {
  documentsInsightsBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the document.' }),
    startDate: t.Optional(
      t.Date({ description: 'Start of the insights window (inclusive). Defaults to 30 days ago.' }),
    ),
    endDate: t.Optional(
      t.Date({ description: 'End of the insights window (inclusive). Defaults to today.' }),
    ),
  }),
  documentsInsightsResponse200: t.Object({ data: t.Optional(t.Array(DocumentInsightSchema)) }),
  documentsInsightsResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsInsightsModel = {
  [k in keyof typeof DocumentsInsightsModel]: UnwrapSchema<(typeof DocumentsInsightsModel)[k]>
}
