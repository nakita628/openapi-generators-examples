import { t, type UnwrapSchema } from 'elysia'

export const ActionGetdefaultcreditspecificationModel = {
  GET_GetDefaultCreditSpecificationQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InstanceFamily: t.UnionEnum(['t2', 't3', 't3a', 't4g'], { default: undefined }),
    Action: t.Literal('GetDefaultCreditSpecification'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetDefaultCreditSpecificationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetDefaultCreditSpecificationQuery: t.Object({
    Action: t.Literal('GetDefaultCreditSpecification'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetDefaultCreditSpecificationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetdefaultcreditspecificationModel = {
  [k in keyof typeof ActionGetdefaultcreditspecificationModel]: UnwrapSchema<
    (typeof ActionGetdefaultcreditspecificationModel)[k]
  >
}
