import { t, type UnwrapSchema } from 'elysia'
import { HistoryExportResultEntitySchema } from '../../components/schemas'

export const HistoryExportResultsModel = {
  GetHistoryExportResultsQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    history_export_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetHistoryExportResultsResponse200: t.Array(HistoryExportResultEntitySchema),
} as const

export type HistoryExportResultsModel = {
  [k in keyof typeof HistoryExportResultsModel]: UnwrapSchema<(typeof HistoryExportResultsModel)[k]>
}
