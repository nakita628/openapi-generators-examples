import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreateverifiedaccessinstanceModel = {
  GET_CreateVerifiedAccessInstanceQuery: t.Object({
    Description: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateVerifiedAccessInstance'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateVerifiedAccessInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVerifiedAccessInstanceQuery: t.Object({
    Action: t.Literal('CreateVerifiedAccessInstance'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateVerifiedAccessInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateverifiedaccessinstanceModel = {
  [k in keyof typeof ActionCreateverifiedaccessinstanceModel]: UnwrapSchema<
    (typeof ActionCreateverifiedaccessinstanceModel)[k]
  >
}
