import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTextractGetlendinganalysissummaryModel = {
  GetLendingAnalysisSummaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Textract.GetLendingAnalysisSummary'),
  }),
} as const

export type XAmzTargetTextractGetlendinganalysissummaryModel = {
  [k in keyof typeof XAmzTargetTextractGetlendinganalysissummaryModel]: UnwrapSchema<
    (typeof XAmzTargetTextractGetlendinganalysissummaryModel)[k]
  >
}
