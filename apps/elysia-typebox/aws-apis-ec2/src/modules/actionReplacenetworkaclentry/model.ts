import { t, type UnwrapSchema } from 'elysia'
import { IntegerSchema } from '../../components/schemas'

export const ActionReplacenetworkaclentryModel = {
  GET_ReplaceNetworkAclEntryQuery: t.Object({
    CidrBlock: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Egress: t.Boolean(),
    Icmp: t.Optional(
      t.ObjectString(
        {
          Code: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          Type: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'Describes the ICMP type and code.' },
      ),
    ),
    Ipv6CidrBlock: t.Optional(t.String()),
    NetworkAclId: t.String(),
    PortRange: t.Optional(
      t.ObjectString(
        {
          From: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          To: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'Describes a range of ports.' },
      ),
    ),
    Protocol: t.String(),
    RuleAction: t.UnionEnum(['allow', 'deny'], { default: undefined }),
    RuleNumber: t.Integer({ maximum: 9007199254740991 }),
    Action: t.Literal('ReplaceNetworkAclEntry'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ReplaceNetworkAclEntryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ReplaceNetworkAclEntryQuery: t.Object({
    Action: t.Literal('ReplaceNetworkAclEntry'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ReplaceNetworkAclEntryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionReplacenetworkaclentryModel = {
  [k in keyof typeof ActionReplacenetworkaclentryModel]: UnwrapSchema<
    (typeof ActionReplacenetworkaclentryModel)[k]
  >
}
