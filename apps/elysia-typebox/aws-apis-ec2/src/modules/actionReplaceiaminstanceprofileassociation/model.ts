import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ActionReplaceiaminstanceprofileassociationModel = {
  GET_ReplaceIamInstanceProfileAssociationQuery: t.Object({
    IamInstanceProfile: t.ObjectString(
      {
        Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      { description: 'Describes an IAM instance profile.' },
    ),
    AssociationId: t.String(),
    Action: t.Literal('ReplaceIamInstanceProfileAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ReplaceIamInstanceProfileAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ReplaceIamInstanceProfileAssociationQuery: t.Object({
    Action: t.Literal('ReplaceIamInstanceProfileAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ReplaceIamInstanceProfileAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionReplaceiaminstanceprofileassociationModel = {
  [k in keyof typeof ActionReplaceiaminstanceprofileassociationModel]: UnwrapSchema<
    (typeof ActionReplaceiaminstanceprofileassociationModel)[k]
  >
}
