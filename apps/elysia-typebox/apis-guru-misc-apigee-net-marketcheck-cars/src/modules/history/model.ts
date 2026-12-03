import { t, type UnwrapSchema } from 'elysia'
import { HistoricalListingSchema } from '../../components/schemas'

export const HistoryModel = {
  getHistoryCarUkByVrmParams: t.Object({ vrm: t.String() }),
  getHistoryCarUkByVrmQuery: t.Object({
    api_key: t.Optional(t.String()),
    page: t.Optional(t.Number({ format: 'number' })),
    include_duplicates: t.Optional(t.Boolean()),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc', 'ASC', 'DESC'], { default: undefined })),
  }),
  getHistoryCarUkByVrmResponse200: t.Array(HistoricalListingSchema),
  getCarHistoryParams: t.Object({ vin: t.String({ minLength: 10 }) }),
  getCarHistoryQuery: t.Object({
    api_key: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    page: t.Optional(t.Number({ format: 'number' })),
    include_duplicates: t.Optional(t.Boolean()),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc', 'ASC', 'DESC'], { default: undefined })),
  }),
  getCarHistoryResponse200: t.Array(HistoricalListingSchema),
} as const

export type HistoryModel = {
  [k in keyof typeof HistoryModel]: UnwrapSchema<(typeof HistoryModel)[k]>
}
