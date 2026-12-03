import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteverifiedaccessinstanceModel = {
  GET_DeleteVerifiedAccessInstanceQuery: t.Object({
    VerifiedAccessInstanceId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('DeleteVerifiedAccessInstance'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteVerifiedAccessInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVerifiedAccessInstanceQuery: t.Object({
    Action: t.Literal('DeleteVerifiedAccessInstance'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteVerifiedAccessInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteverifiedaccessinstanceModel = {
  [k in keyof typeof ActionDeleteverifiedaccessinstanceModel]: UnwrapSchema<
    (typeof ActionDeleteverifiedaccessinstanceModel)[k]
  >
}
