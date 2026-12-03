import { t, type UnwrapSchema } from 'elysia'

export const ActionModifydefaultcreditspecificationModel = {
  GET_ModifyDefaultCreditSpecificationQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InstanceFamily: t.UnionEnum(['t2', 't3', 't3a', 't4g'], { default: undefined }),
    CpuCredits: t.String(),
    Action: t.Literal('ModifyDefaultCreditSpecification'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyDefaultCreditSpecificationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDefaultCreditSpecificationQuery: t.Object({
    Action: t.Literal('ModifyDefaultCreditSpecification'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyDefaultCreditSpecificationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydefaultcreditspecificationModel = {
  [k in keyof typeof ActionModifydefaultcreditspecificationModel]: UnwrapSchema<
    (typeof ActionModifydefaultcreditspecificationModel)[k]
  >
}
