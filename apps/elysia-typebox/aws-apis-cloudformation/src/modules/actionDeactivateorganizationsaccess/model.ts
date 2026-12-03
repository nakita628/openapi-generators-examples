import { t, type UnwrapSchema } from 'elysia'

export const ActionDeactivateorganizationsaccessModel = {
  GET_DeactivateOrganizationsAccessQuery: t.Object({
    Action: t.Literal('DeactivateOrganizationsAccess'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DeactivateOrganizationsAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeactivateOrganizationsAccessQuery: t.Object({
    Action: t.Literal('DeactivateOrganizationsAccess'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DeactivateOrganizationsAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeactivateorganizationsaccessModel = {
  [k in keyof typeof ActionDeactivateorganizationsaccessModel]: UnwrapSchema<
    (typeof ActionDeactivateorganizationsaccessModel)[k]
  >
}
