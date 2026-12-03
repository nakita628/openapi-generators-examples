import { t, type UnwrapSchema } from 'elysia'
import { SecurityGroupIDSchema, TagValueSchema } from '../../components/schemas'

export const CreatereplicationconfigurationtemplateModel = {
  CreateReplicationConfigurationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateReplicationConfigurationTemplateBody: t.Object({
    associateDefaultSecurityGroup: t.Boolean({
      description:
        'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
    }),
    bandwidthThrottling: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Request to configure bandwidth throttling during Replication Settings template creation.',
    }),
    createPublicIP: t.Boolean({
      description: 'Request to create Public IP during Replication Settings template creation.',
    }),
    dataPlaneRouting: t.UnionEnum(['PRIVATE_IP', 'PUBLIC_IP'], {
      description:
        'Request to configure data plane routing during Replication Settings template creation.',
      default: undefined,
    }),
    defaultLargeStagingDiskType: t.UnionEnum(['GP2', 'ST1', 'GP3'], {
      description:
        'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
      default: undefined,
    }),
    ebsEncryption: t.UnionEnum(['DEFAULT', 'CUSTOM'], {
      description:
        'Request to configure EBS encryption during Replication Settings template creation.',
      default: undefined,
    }),
    ebsEncryptionKeyArn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description:
          'Request to configure an EBS encryption key during Replication Settings template creation.',
      }),
    ),
    replicationServerInstanceType: t.String({
      minLength: 0,
      maxLength: 255,
      description:
        'Request to configure the Replication Server instance type during Replication Settings template creation.',
    }),
    replicationServersSecurityGroupsIDs: t.Array(SecurityGroupIDSchema, {
      minItems: 0,
      maxItems: 32,
      description:
        'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
    }),
    stagingAreaSubnetId: t.String({
      pattern: '^subnet-[0-9a-fA-F]{8,}$',
      minLength: 0,
      maxLength: 255,
      description:
        'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
    }),
    stagingAreaTags: t.Record(t.String(), TagValueSchema, {
      description:
        'Request to configure Staging Area tags during Replication Settings template creation.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        description: 'Request to configure tags during Replication Settings template creation.',
      }),
    ),
    useDedicatedReplicationServer: t.Boolean({
      description:
        'Request to use Dedicated Replication Servers during Replication Settings template creation.',
    }),
  }),
} as const

export type CreatereplicationconfigurationtemplateModel = {
  [k in keyof typeof CreatereplicationconfigurationtemplateModel]: UnwrapSchema<
    (typeof CreatereplicationconfigurationtemplateModel)[k]
  >
}
