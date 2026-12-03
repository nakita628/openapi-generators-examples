import { t, type UnwrapSchema } from 'elysia'

export const ReportsModel = {
  getReportTenNinetyNineQuery: t.Object({ reportYear: t.Optional(t.String()) }),
  getReportTenNinetyNineHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getReportAgedPayablesByContactQuery: t.Object({
    contactId: t.String({ format: 'uuid' }),
    date: t.Optional(t.Date()),
    fromDate: t.Optional(t.Date()),
    toDate: t.Optional(t.Date()),
  }),
  getReportAgedPayablesByContactHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getReportAgedReceivablesByContactQuery: t.Object({
    contactId: t.String({ format: 'uuid' }),
    date: t.Optional(t.Date()),
    fromDate: t.Optional(t.Date()),
    toDate: t.Optional(t.Date()),
  }),
  getReportAgedReceivablesByContactHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getReportBalanceSheetQuery: t.Object({
    date: t.Optional(t.Date()),
    periods: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timeframe: t.Optional(t.UnionEnum(['MONTH', 'QUARTER', 'YEAR'], { default: undefined })),
    trackingOptionID1: t.Optional(t.String()),
    trackingOptionID2: t.Optional(t.String()),
    standardLayout: t.Optional(t.Boolean()),
    paymentsOnly: t.Optional(t.Boolean()),
  }),
  getReportBalanceSheetHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getReportBankSummaryQuery: t.Object({
    fromDate: t.Optional(t.Date()),
    toDate: t.Optional(t.Date()),
  }),
  getReportBankSummaryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getReportFromIdParams: t.Object({ ReportID: t.String() }),
  getReportFromIdHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getReportBudgetSummaryQuery: t.Object({
    date: t.Optional(t.Date()),
    periods: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timeframe: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getReportBudgetSummaryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getReportExecutiveSummaryQuery: t.Object({ date: t.Optional(t.Date()) }),
  getReportExecutiveSummaryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getReportsListHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getReportProfitAndLossQuery: t.Object({
    fromDate: t.Optional(t.Date()),
    toDate: t.Optional(t.Date()),
    periods: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timeframe: t.Optional(t.UnionEnum(['MONTH', 'QUARTER', 'YEAR'], { default: undefined })),
    trackingCategoryID: t.Optional(t.String()),
    trackingCategoryID2: t.Optional(t.String()),
    trackingOptionID: t.Optional(t.String()),
    trackingOptionID2: t.Optional(t.String()),
    standardLayout: t.Optional(t.Boolean()),
    paymentsOnly: t.Optional(t.Boolean()),
  }),
  getReportProfitAndLossHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getReportTrialBalanceQuery: t.Object({
    date: t.Optional(t.Date()),
    paymentsOnly: t.Optional(t.Boolean()),
  }),
  getReportTrialBalanceHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type ReportsModel = {
  [k in keyof typeof ReportsModel]: UnwrapSchema<(typeof ReportsModel)[k]>
}
