import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema } from '../../components/schemas'

export const ActionModifysubnetattributeModel = {
  GET_ModifySubnetAttributeQuery: t.Object({
    AssignIpv6AddressOnCreation: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    MapPublicIpOnLaunch: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    SubnetId: t.String(),
    MapCustomerOwnedIpOnLaunch: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    CustomerOwnedIpv4Pool: t.Optional(t.String()),
    EnableDns64: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    PrivateDnsHostnameTypeOnLaunch: t.Optional(
      t.UnionEnum(['ip-name', 'resource-name'], { default: undefined }),
    ),
    EnableResourceNameDnsARecordOnLaunch: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    EnableResourceNameDnsAAAARecordOnLaunch: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    EnableLniAtDeviceIndex: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DisableLniAtDeviceIndex: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    Action: t.Literal('ModifySubnetAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifySubnetAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifySubnetAttributeQuery: t.Object({
    Action: t.Literal('ModifySubnetAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifySubnetAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifysubnetattributeModel = {
  [k in keyof typeof ActionModifysubnetattributeModel]: UnwrapSchema<
    (typeof ActionModifysubnetattributeModel)[k]
  >
}
