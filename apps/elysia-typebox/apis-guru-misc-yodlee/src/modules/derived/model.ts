import { t, type UnwrapSchema } from 'elysia'

export const DerivedModel = {
  getHoldingSummaryQuery: t.Object({
    accountIds: t.Optional(t.String()),
    classificationType: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  getNetworthQuery: t.Object({
    accountIds: t.Optional(t.String()),
    container: t.Optional(t.String()),
    fromDate: t.Optional(t.String()),
    include: t.Optional(t.String()),
    interval: t.Optional(t.String()),
    skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    toDate: t.Optional(t.String()),
    top: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getTransactionSummaryQuery: t.Object({
    accountId: t.Optional(t.String()),
    categoryId: t.Optional(t.String()),
    categoryType: t.Optional(t.String()),
    fromDate: t.Optional(t.String()),
    groupBy: t.String(),
    include: t.Optional(t.String()),
    includeUserCategory: t.Optional(t.Boolean()),
    interval: t.Optional(t.String()),
    toDate: t.Optional(t.String()),
  }),
} as const

export type DerivedModel = {
  [k in keyof typeof DerivedModel]: UnwrapSchema<(typeof DerivedModel)[k]>
}
