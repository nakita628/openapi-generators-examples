import { t, type UnwrapSchema } from 'elysia'
import {
  ReplicationConfigurationReplicatedDiskSchema,
  SecurityGroupIDSchema,
  TagValueSchema,
} from '../../components/schemas'

export const UpdatereplicationconfigurationModel = {
  UpdateReplicationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateReplicationConfigurationBody: t.Object({
    associateDefaultSecurityGroup: t.Optional(
      t.Boolean({
        description:
          'Update replication configuration associate default Application Migration Service Security group request.',
      }),
    ),
    bandwidthThrottling: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Update replication configuration bandwidth throttling request.',
      }),
    ),
    createPublicIP: t.Optional(
      t.Boolean({ description: 'Update replication configuration create Public IP request.' }),
    ),
    dataPlaneRouting: t.Optional(
      t.UnionEnum(['PRIVATE_IP', 'PUBLIC_IP'], {
        description: 'Update replication configuration data plane routing request.',
        default: undefined,
      }),
    ),
    defaultLargeStagingDiskType: t.Optional(
      t.UnionEnum(['GP2', 'ST1', 'GP3'], {
        description:
          'Update replication configuration use default large Staging Disk type request.',
        default: undefined,
      }),
    ),
    ebsEncryption: t.Optional(
      t.UnionEnum(['DEFAULT', 'CUSTOM'], {
        description: 'Update replication configuration EBS encryption request.',
        default: undefined,
      }),
    ),
    ebsEncryptionKeyArn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description: 'Update replication configuration EBS encryption key ARN request.',
      }),
    ),
    name: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 128,
        description: 'Update replication configuration name request.',
      }),
    ),
    replicatedDisks: t.Optional(
      t.Array(ReplicationConfigurationReplicatedDiskSchema, {
        minItems: 0,
        maxItems: 60,
        description: 'Update replication configuration replicated disks request.',
      }),
    ),
    replicationServerInstanceType: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description: 'Update replication configuration Replication Server instance type request.',
      }),
    ),
    replicationServersSecurityGroupsIDs: t.Optional(
      t.Array(SecurityGroupIDSchema, {
        minItems: 0,
        maxItems: 32,
        description:
          'Update replication configuration Replication Server Security Groups IDs request.',
      }),
    ),
    sourceServerID: t.String({
      pattern: '^s-[0-9a-zA-Z]{17}$',
      minLength: 19,
      maxLength: 19,
      description: 'Update replication configuration Source Server ID request.',
    }),
    stagingAreaSubnetId: t.Optional(
      t.String({
        pattern: '^subnet-[0-9a-fA-F]{8,}$',
        minLength: 0,
        maxLength: 255,
        description: 'Update replication configuration Staging Area subnet request.',
      }),
    ),
    stagingAreaTags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        description: 'Update replication configuration Staging Area Tags request.',
      }),
    ),
    useDedicatedReplicationServer: t.Optional(
      t.Boolean({
        description: 'Update replication configuration use dedicated Replication Server request.',
      }),
    ),
  }),
} as const

export type UpdatereplicationconfigurationModel = {
  [k in keyof typeof UpdatereplicationconfigurationModel]: UnwrapSchema<
    (typeof UpdatereplicationconfigurationModel)[k]
  >
}
