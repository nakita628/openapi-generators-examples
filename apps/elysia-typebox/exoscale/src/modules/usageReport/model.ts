import { t, type UnwrapSchema } from 'elysia'

export const UsageReportModel = {
  getUsageReportQuery: t.Object({ period: t.Optional(t.String()) }),
  getUsageReportResponse200: t.Object({
    usage: t.Optional(
      t.Array(
        t.Object(
          {
            from: t.ReadonlyOptional(
              t.String({ description: 'Period Start Date', readOnly: true }),
            ),
            to: t.ReadonlyOptional(t.String({ description: 'Period End Date', readOnly: true })),
            product: t.ReadonlyOptional(t.String({ description: 'Product', readOnly: true })),
            variable: t.ReadonlyOptional(t.String({ description: 'Variable', readOnly: true })),
            description: t.ReadonlyOptional(
              t.String({ description: 'Description', readOnly: true }),
            ),
            quantity: t.ReadonlyOptional(t.String({ description: 'Quantity', readOnly: true })),
            unit: t.ReadonlyOptional(t.String({ description: 'Unit', readOnly: true })),
          },
          { description: 'Usage' },
        ),
      ),
    ),
  }),
} as const

export type UsageReportModel = {
  [k in keyof typeof UsageReportModel]: UnwrapSchema<(typeof UsageReportModel)[k]>
}
