import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCodecommit20150413BatchdisassociateapprovalruletemplatefromrepositoriesModel =
  {
    BatchDisassociateApprovalRuleTemplateFromRepositoriesHeaders: t.Object({
      'x-amz-content-sha256': t.Optional(t.String()),
      'x-amz-date': t.Optional(t.String()),
      'x-amz-algorithm': t.Optional(t.String()),
      'x-amz-credential': t.Optional(t.String()),
      'x-amz-security-token': t.Optional(t.String()),
      'x-amz-signature': t.Optional(t.String()),
      'x-amz-signedheaders': t.Optional(t.String()),
      'x-amz-target': t.Literal(
        'CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
      ),
    }),
  } as const

export type XAmzTargetCodecommit20150413BatchdisassociateapprovalruletemplatefromrepositoriesModel =
  {
    [
      k in keyof typeof XAmzTargetCodecommit20150413BatchdisassociateapprovalruletemplatefromrepositoriesModel
    ]: UnwrapSchema<
      (typeof XAmzTargetCodecommit20150413BatchdisassociateapprovalruletemplatefromrepositoriesModel)[k]
    >
  }
