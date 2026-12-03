import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeorganizationsaccessModel = {
  GET_DescribeOrganizationsAccessQuery: t.Object({
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    Action: t.Literal('DescribeOrganizationsAccess'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeOrganizationsAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeOrganizationsAccessQuery: t.Object({
    Action: t.Literal('DescribeOrganizationsAccess'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeOrganizationsAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeorganizationsaccessModel = {
  [k in keyof typeof ActionDescribeorganizationsaccessModel]: UnwrapSchema<
    (typeof ActionDescribeorganizationsaccessModel)[k]
  >
}
