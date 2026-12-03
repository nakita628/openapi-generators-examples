import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCodestar20170419DisassociateteammemberModel = {
  DisassociateTeamMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CodeStar_20170419.DisassociateTeamMember'),
  }),
} as const

export type XAmzTargetCodestar20170419DisassociateteammemberModel = {
  [k in keyof typeof XAmzTargetCodestar20170419DisassociateteammemberModel]: UnwrapSchema<
    (typeof XAmzTargetCodestar20170419DisassociateteammemberModel)[k]
  >
}
