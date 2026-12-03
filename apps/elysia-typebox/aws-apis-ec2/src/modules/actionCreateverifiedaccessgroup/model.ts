import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreateverifiedaccessgroupModel = {
  GET_CreateVerifiedAccessGroupQuery: t.Object({
    VerifiedAccessInstanceId: t.String(),
    Description: t.Optional(t.String()),
    PolicyDocument: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateVerifiedAccessGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateVerifiedAccessGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVerifiedAccessGroupQuery: t.Object({
    Action: t.Literal('CreateVerifiedAccessGroup'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateVerifiedAccessGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateverifiedaccessgroupModel = {
  [k in keyof typeof ActionCreateverifiedaccessgroupModel]: UnwrapSchema<
    (typeof ActionCreateverifiedaccessgroupModel)[k]
  >
}
