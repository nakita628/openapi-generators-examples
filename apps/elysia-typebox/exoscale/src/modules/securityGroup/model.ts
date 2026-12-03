import { t, type UnwrapSchema } from 'elysia'
import { SecurityGroupSchema, SecurityGroupResourceSchema } from '../../components/schemas'

export const SecurityGroupModel = {
  deleteRuleFromSecurityGroupParams: t.Object({
    id: t.String({ format: 'uuid' }),
    'rule-id': t.String({ format: 'uuid' }),
  }),
  listSecurityGroupsQuery: t.Object({
    visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
  }),
  listSecurityGroupsResponse200: t.Object({
    'security-groups': t.Optional(t.Array(SecurityGroupSchema)),
  }),
  createSecurityGroupBody: t.Object({
    name: t.String({ minLength: 1, maxLength: 255, description: 'Security Group name' }),
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Security Group description' }),
    ),
  }),
  getSecurityGroupParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteSecurityGroupParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  addRuleToSecurityGroupParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  addRuleToSecurityGroupBody: t.Object({
    'flow-direction': t.UnionEnum(['ingress', 'egress'], {
      description: 'Network flow direction to match',
      default: undefined,
    }),
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Security Group rule description' }),
    ),
    network: t.Optional(t.String({ description: 'CIDR-formatted network allowed' })),
    'security-group': t.Optional(SecurityGroupResourceSchema),
    protocol: t.UnionEnum(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6'], {
      description: 'Network protocol',
      default: undefined,
    }),
    icmp: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.Union([t.Integer({ format: 'int64', minimum: -1, maximum: 254 }), t.Null()]),
          ),
          type: t.Optional(
            t.Union([t.Integer({ format: 'int64', minimum: -1, maximum: 254 }), t.Null()]),
          ),
        },
        { description: 'ICMP details (default: -1 (ANY))' },
      ),
    ),
    'start-port': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 65535,
        description: 'Start port of the range',
      }),
    ),
    'end-port': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 65535,
        description: 'End port of the range',
      }),
    ),
  }),
} as const

export type SecurityGroupModel = {
  [k in keyof typeof SecurityGroupModel]: UnwrapSchema<(typeof SecurityGroupModel)[k]>
}
