import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRedshiftdataGetstatementresultModel = {
  GetStatementResultQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  GetStatementResultHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('RedshiftData.GetStatementResult'),
  }),
} as const

export type XAmzTargetRedshiftdataGetstatementresultModel = {
  [k in keyof typeof XAmzTargetRedshiftdataGetstatementresultModel]: UnwrapSchema<
    (typeof XAmzTargetRedshiftdataGetstatementresultModel)[k]
  >
}
