import { t, type UnwrapSchema } from 'elysia'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  ElasticIpRefSchema,
  InstancePoolSchema,
  InstanceTypeRefSchema,
  LabelsSchema,
  PrivateNetworkRefSchema,
  SecurityGroupRefSchema,
  SshKeyRefSchema,
  TemplateRefSchema,
} from '../../components/schemas'

export const InstancePoolModel = {
  listInstancePoolsResponse200: t.Object({
    'instance-pools': t.Optional(t.Array(InstancePoolSchema)),
  }),
  createInstancePoolBody: t.Object({
    'application-consistent-snapshot-enabled': t.Optional(
      t.Boolean({ description: 'Enable application consistent snapshots' }),
    ),
    'anti-affinity-groups': t.Optional(
      t.Array(AntiAffinityGroupRefSchema, {
        uniqueItems: true,
        description: 'Instance Pool Anti-affinity Groups',
      }),
    ),
    description: t.Optional(t.String({ maxLength: 255, description: 'Instance Pool description' })),
    'public-ip-assignment': t.Optional(
      t.UnionEnum(['inet4', 'dual', 'none'], {
        description:
          "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
        default: undefined,
      }),
    ),
    labels: t.Optional(LabelsSchema),
    'security-groups': t.Optional(
      t.Array(SecurityGroupRefSchema, {
        uniqueItems: true,
        description: 'Instance Pool Security Groups',
      }),
    ),
    'elastic-ips': t.Optional(
      t.Array(ElasticIpRefSchema, { uniqueItems: true, description: 'Instances Elastic IPs' }),
    ),
    name: t.String({ minLength: 1, maxLength: 255, description: 'Instance Pool name' }),
    'instance-type': InstanceTypeRefSchema,
    'min-available': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Minimum number of running Instances',
      }),
    ),
    'private-networks': t.Optional(
      t.Array(PrivateNetworkRefSchema, {
        uniqueItems: true,
        description: 'Instance Pool Private Networks',
      }),
    ),
    template: TemplateRefSchema,
    size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      description: 'Number of Instances',
    }),
    'ssh-key': t.Optional(SshKeyRefSchema),
    'instance-prefix': t.Optional(
      t.String({
        minLength: 1,
        maxLength: 30,
        description: 'Prefix to apply to Instances names (default: pool)',
      }),
    ),
    'user-data': t.Optional(
      t.String({ minLength: 1, maxLength: 32768, description: 'Instances Cloud-init user-data' }),
    ),
    'deploy-target': t.Optional(DeployTargetRefSchema),
    'ipv6-enabled': t.Optional(
      t.Boolean({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' }),
    ),
    'disk-size': t.Integer({
      format: 'int64',
      minimum: 10,
      maximum: 51200,
      description: 'Instances disk size in GiB',
    }),
    'ssh-keys': t.Optional(
      t.Array(SshKeyRefSchema, { uniqueItems: true, description: 'Instances SSH Keys' }),
    ),
  }),
  getInstancePoolParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateInstancePoolParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateInstancePoolBody: t.Object({
    'application-consistent-snapshot-enabled': t.Optional(
      t.Boolean({ description: 'Enable application consistent snapshots' }),
    ),
    'anti-affinity-groups': t.Optional(
      t.Union([
        t.Array(AntiAffinityGroupRefSchema, {
          uniqueItems: true,
          description: 'Instance Pool Anti-affinity Groups',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(t.String({ maxLength: 255, description: 'Instance Pool description' })),
    'public-ip-assignment': t.Optional(
      t.UnionEnum(['inet4', 'dual'], {
        description: 'Determines public IP assignment of the Instances.',
        default: undefined,
      }),
    ),
    labels: t.Optional(LabelsSchema),
    'security-groups': t.Optional(
      t.Union([
        t.Array(SecurityGroupRefSchema, {
          uniqueItems: true,
          description: 'Instance Pool Security Groups',
        }),
        t.Null(),
      ]),
    ),
    'elastic-ips': t.Optional(
      t.Union([t.Array(ElasticIpRefSchema, { description: 'Instances Elastic IPs' }), t.Null()]),
    ),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Instance Pool name' })),
    'instance-type': t.Optional(InstanceTypeRefSchema),
    'min-available': t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Minimum number of running Instances',
        }),
        t.Null(),
      ]),
    ),
    'private-networks': t.Optional(
      t.Union([
        t.Array(PrivateNetworkRefSchema, {
          uniqueItems: true,
          description: 'Instance Pool Private Networks',
        }),
        t.Null(),
      ]),
    ),
    template: t.Optional(TemplateRefSchema),
    'ssh-key': t.Optional(SshKeyRefSchema),
    'instance-prefix': t.Optional(
      t.Union([
        t.String({ description: 'Prefix to apply to Instances names (default: pool)' }),
        t.Null(),
      ]),
    ),
    'user-data': t.Optional(
      t.Union([
        t.String({ minLength: 1, description: 'Instances Cloud-init user-data' }),
        t.Null(),
      ]),
    ),
    'deploy-target': t.Optional(DeployTargetRefSchema),
    'ipv6-enabled': t.Optional(
      t.Boolean({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' }),
    ),
    'disk-size': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 10,
        maximum: 51200,
        description: 'Instances disk size in GiB',
      }),
    ),
    'ssh-keys': t.Optional(
      t.Union([
        t.Array(SshKeyRefSchema, { uniqueItems: true, description: 'Instances SSH keys' }),
        t.Null(),
      ]),
    ),
  }),
  deleteInstancePoolParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  resetInstancePoolFieldParams: t.Object({
    id: t.String({ format: 'uuid' }),
    field: t.UnionEnum(
      [
        'anti-affinity-groups',
        'description',
        'labels',
        'security-groups',
        'elastic-ips',
        'private-networks',
        'ssh-key',
        'user-data',
        'deploy-target',
        'ipv6-enabled',
      ],
      { default: undefined },
    ),
  }),
} as const

export type InstancePoolModel = {
  [k in keyof typeof InstancePoolModel]: UnwrapSchema<(typeof InstancePoolModel)[k]>
}
