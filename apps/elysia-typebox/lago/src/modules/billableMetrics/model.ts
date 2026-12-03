import { t, type UnwrapSchema } from 'elysia'

export const BillableMetricsModel = {
  findAllBillableMetricsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
  findBillableMetricParams: t.Object({ code: t.String({ example: 'storage' }) }),
  updateBillableMetricParams: t.Object({ code: t.String({ example: 'storage' }) }),
  destroyBillableMetricParams: t.Object({ code: t.String({ example: 'storage' }) }),
} as const

export type BillableMetricsModel = {
  [k in keyof typeof BillableMetricsModel]: UnwrapSchema<(typeof BillableMetricsModel)[k]>
}
