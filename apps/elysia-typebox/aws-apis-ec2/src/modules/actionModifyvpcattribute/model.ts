import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema } from '../../components/schemas'

export const ActionModifyvpcattributeModel = {
  GET_ModifyVpcAttributeQuery: t.Object({
    EnableDnsHostnames: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    EnableDnsSupport: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    VpcId: t.String(),
    EnableNetworkAddressUsageMetrics: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    Action: t.Literal('ModifyVpcAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVpcAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVpcAttributeQuery: t.Object({
    Action: t.Literal('ModifyVpcAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVpcAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvpcattributeModel = {
  [k in keyof typeof ActionModifyvpcattributeModel]: UnwrapSchema<
    (typeof ActionModifyvpcattributeModel)[k]
  >
}
