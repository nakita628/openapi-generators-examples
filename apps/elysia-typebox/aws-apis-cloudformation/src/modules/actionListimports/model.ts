import { t, type UnwrapSchema } from 'elysia'

export const ActionListimportsModel = {
  GET_ListImportsQuery: t.Object({
    ExportName: t.String(),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    Action: t.Literal('ListImports'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ListImportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListImportsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListImports'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ListImportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListimportsModel = {
  [k in keyof typeof ActionListimportsModel]: UnwrapSchema<(typeof ActionListimportsModel)[k]>
}
