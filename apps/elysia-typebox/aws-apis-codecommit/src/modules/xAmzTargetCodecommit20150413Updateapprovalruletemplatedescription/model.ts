import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCodecommit20150413UpdateapprovalruletemplatedescriptionModel = {
  UpdateApprovalRuleTemplateDescriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CodeCommit_20150413.UpdateApprovalRuleTemplateDescription'),
  }),
} as const

export type XAmzTargetCodecommit20150413UpdateapprovalruletemplatedescriptionModel = {
  [
    k in keyof typeof XAmzTargetCodecommit20150413UpdateapprovalruletemplatedescriptionModel
  ]: UnwrapSchema<
    (typeof XAmzTargetCodecommit20150413UpdateapprovalruletemplatedescriptionModel)[k]
  >
}
