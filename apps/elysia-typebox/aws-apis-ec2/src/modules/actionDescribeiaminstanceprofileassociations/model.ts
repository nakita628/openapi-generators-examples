import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeiaminstanceprofileassociationsModel = {
  GET_DescribeIamInstanceProfileAssociationsQuery: t.Object({
    AssociationId: t.Optional(t.Array(t.String())),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeIamInstanceProfileAssociations'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeIamInstanceProfileAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeIamInstanceProfileAssociationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeIamInstanceProfileAssociations'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeIamInstanceProfileAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeiaminstanceprofileassociationsModel = {
  [k in keyof typeof ActionDescribeiaminstanceprofileassociationsModel]: UnwrapSchema<
    (typeof ActionDescribeiaminstanceprofileassociationsModel)[k]
  >
}
