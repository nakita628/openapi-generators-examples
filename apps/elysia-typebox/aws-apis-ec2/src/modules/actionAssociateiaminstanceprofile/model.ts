import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ActionAssociateiaminstanceprofileModel = {
  GET_AssociateIamInstanceProfileQuery: t.Object({
    IamInstanceProfile: t.ObjectString(
      {
        Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      { description: 'Describes an IAM instance profile.' },
    ),
    InstanceId: t.String(),
    Action: t.Literal('AssociateIamInstanceProfile'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateIamInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateIamInstanceProfileQuery: t.Object({
    Action: t.Literal('AssociateIamInstanceProfile'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateIamInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociateiaminstanceprofileModel = {
  [k in keyof typeof ActionAssociateiaminstanceprofileModel]: UnwrapSchema<
    (typeof ActionAssociateiaminstanceprofileModel)[k]
  >
}
