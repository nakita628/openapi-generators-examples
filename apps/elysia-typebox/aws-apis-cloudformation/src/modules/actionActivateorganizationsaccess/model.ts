import { t, type UnwrapSchema } from 'elysia'

export const ActionActivateorganizationsaccessModel = {
  GET_ActivateOrganizationsAccessQuery: t.Object({
    Action: t.Literal('ActivateOrganizationsAccess'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ActivateOrganizationsAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ActivateOrganizationsAccessQuery: t.Object({
    Action: t.Literal('ActivateOrganizationsAccess'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ActivateOrganizationsAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionActivateorganizationsaccessModel = {
  [k in keyof typeof ActionActivateorganizationsaccessModel]: UnwrapSchema<
    (typeof ActionActivateorganizationsaccessModel)[k]
  >
}
