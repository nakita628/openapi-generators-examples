import { t, type UnwrapSchema } from 'elysia'
import { InstanceCreditSpecificationRequestSchema } from '../../components/schemas'

export const ActionModifyinstancecreditspecificationModel = {
  GET_ModifyInstanceCreditSpecificationQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    InstanceCreditSpecification: t.Array(
      t.Intersect([InstanceCreditSpecificationRequestSchema, t.Unknown()]),
    ),
    Action: t.Literal('ModifyInstanceCreditSpecification'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyInstanceCreditSpecificationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyInstanceCreditSpecificationQuery: t.Object({
    Action: t.Literal('ModifyInstanceCreditSpecification'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyInstanceCreditSpecificationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyinstancecreditspecificationModel = {
  [k in keyof typeof ActionModifyinstancecreditspecificationModel]: UnwrapSchema<
    (typeof ActionModifyinstancecreditspecificationModel)[k]
  >
}
