import { t, type UnwrapSchema } from 'elysia'

export const ActionGenerateorganizationsaccessreportModel = {
  GET_GenerateOrganizationsAccessReportQuery: t.Object({
    EntityPath: t.String({
      pattern: '^o-[0-9a-z]{10,32}\\/r-[0-9a-z]{4,32}[0-9a-z-\\/]*',
      minLength: 19,
      maxLength: 427,
    }),
    OrganizationsPolicyId: t.Optional(t.String({ pattern: '^p-[0-9a-zA-Z_]{8,128}$' })),
    Action: t.Literal('GenerateOrganizationsAccessReport'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GenerateOrganizationsAccessReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GenerateOrganizationsAccessReportQuery: t.Object({
    Action: t.Literal('GenerateOrganizationsAccessReport'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GenerateOrganizationsAccessReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGenerateorganizationsaccessreportModel = {
  [k in keyof typeof ActionGenerateorganizationsaccessreportModel]: UnwrapSchema<
    (typeof ActionGenerateorganizationsaccessreportModel)[k]
  >
}
