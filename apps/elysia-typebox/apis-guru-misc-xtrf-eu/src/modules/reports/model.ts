import { t, type UnwrapSchema } from 'elysia'

export const ReportsModel = {
  delete_11Params: t.Object({
    reportId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  duplicate_1Params: t.Object({
    reportId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  setPreferredParams: t.Object({
    reportId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  generateCSVParams: t.Object({
    reportId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  generatePrinterFriendlyParams: t.Object({
    reportId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type ReportsModel = {
  [k in keyof typeof ReportsModel]: UnwrapSchema<(typeof ReportsModel)[k]>
}
