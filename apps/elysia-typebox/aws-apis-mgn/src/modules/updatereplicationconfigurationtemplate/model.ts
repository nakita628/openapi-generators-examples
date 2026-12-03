import { t, type UnwrapSchema } from 'elysia'
import { SecurityGroupIDSchema, TagValueSchema } from '../../components/schemas'

export const UpdatereplicationconfigurationtemplateModel = {
  UpdateReplicationConfigurationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateReplicationConfigurationTemplateBody: t.Object({
    arn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description: 'Update replication configuration template ARN request.',
      }),
    ),
    associateDefaultSecurityGroup: t.Optional(
      t.Boolean({
        description:
          'Update replication configuration template associate default Application Migration Service Security group request.',
      }),
    ),
    bandwidthThrottling: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Update replication configuration template bandwidth throttling request.',
      }),
    ),
    createPublicIP: t.Optional(
      t.Boolean({
        description: 'Update replication configuration template create Public IP request.',
      }),
    ),
    dataPlaneRouting: t.Optional(
      t.UnionEnum(['PRIVATE_IP', 'PUBLIC_IP'], {
        description: 'Update replication configuration template data plane routing request.',
        default: undefined,
      }),
    ),
    defaultLargeStagingDiskType: t.Optional(
      t.UnionEnum(['GP2', 'ST1', 'GP3'], {
        description:
          'Update replication configuration template use default large Staging Disk type request.',
        default: undefined,
      }),
    ),
    ebsEncryption: t.Optional(
      t.UnionEnum(['DEFAULT', 'CUSTOM'], {
        description: 'Update replication configuration template EBS encryption request.',
        default: undefined,
      }),
    ),
    ebsEncryptionKeyArn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description: 'Update replication configuration template EBS encryption key ARN request.',
      }),
    ),
    replicationConfigurationTemplateID: t.String({
      pattern: '^rct-[0-9a-zA-Z]{17}$',
      minLength: 21,
      maxLength: 21,
      description: 'Update replication configuration template template ID request.',
    }),
    replicationServerInstanceType: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description:
          'Update replication configuration template Replication Server instance type request.',
      }),
    ),
    replicationServersSecurityGroupsIDs: t.Optional(
      t.Array(SecurityGroupIDSchema, {
        minItems: 0,
        maxItems: 32,
        description:
          'Update replication configuration template Replication Server Security groups IDs request.',
      }),
    ),
    stagingAreaSubnetId: t.Optional(
      t.String({
        pattern: '^subnet-[0-9a-fA-F]{8,}$',
        minLength: 0,
        maxLength: 255,
        description: 'Update replication configuration template Staging Area subnet ID request.',
      }),
    ),
    stagingAreaTags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        description: 'Update replication configuration template Staging Area Tags request.',
      }),
    ),
    useDedicatedReplicationServer: t.Optional(
      t.Boolean({
        description:
          'Update replication configuration template use dedicated Replication Server request.',
      }),
    ),
  }),
} as const

export type UpdatereplicationconfigurationtemplateModel = {
  [k in keyof typeof UpdatereplicationconfigurationtemplateModel]: UnwrapSchema<
    (typeof UpdatereplicationconfigurationtemplateModel)[k]
  >
}
