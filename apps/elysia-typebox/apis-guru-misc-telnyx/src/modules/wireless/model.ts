import { t, type UnwrapSchema } from 'elysia'
import { WdrReportSchema } from '../../components/schemas'

export const WirelessModel = {
  getWdrReportsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  getWdrReportsResponse200: t.Object({ data: t.Optional(t.Array(WdrReportSchema)) }),
  createWdrReportResponse201: t.Object({ data: t.Optional(WdrReportSchema) }),
  getWdrReportParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  getWdrReportResponse200: t.Object({ data: t.Optional(WdrReportSchema) }),
  deleteWdrReportParams: t.Object({
    id: t.String({ format: 'uuid', example: '6a09cdc3-8948-47f0-aa62-74ac943d6c58' }),
  }),
  deleteWdrReportResponse200: t.Object({ data: t.Optional(WdrReportSchema) }),
} as const

export type WirelessModel = {
  [k in keyof typeof WirelessModel]: UnwrapSchema<(typeof WirelessModel)[k]>
}
