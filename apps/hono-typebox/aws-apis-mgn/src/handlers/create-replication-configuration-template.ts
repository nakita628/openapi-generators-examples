import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagValueSchema, SecurityGroupIDSchema } from '../components'

export const createReplicationConfigurationTemplateHandler = new Hono().post(
  '/CreateReplicationConfigurationTemplate',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      associateDefaultSecurityGroup: Type.Boolean({
        description:
          'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
      }),
      bandwidthThrottling: Type.Integer({
        minimum: 0,
        description:
          'Request to configure bandwidth throttling during Replication Settings template creation.',
      }),
      createPublicIP: Type.Boolean({
        description: 'Request to create Public IP during Replication Settings template creation.',
      }),
      dataPlaneRouting: Type.Union([Type.Literal('PRIVATE_IP'), Type.Literal('PUBLIC_IP')], {
        description:
          'Request to configure data plane routing during Replication Settings template creation.',
      }),
      defaultLargeStagingDiskType: Type.Union(
        [Type.Literal('GP2'), Type.Literal('ST1'), Type.Literal('GP3')],
        {
          description:
            'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
        },
      ),
      ebsEncryption: Type.Union([Type.Literal('DEFAULT'), Type.Literal('CUSTOM')], {
        description:
          'Request to configure EBS encryption during Replication Settings template creation.',
      }),
      ebsEncryptionKeyArn: Type.Optional(
        Type.String({
          minLength: 20,
          maxLength: 2048,
          description:
            'Request to configure an EBS encryption key during Replication Settings template creation.',
        }),
      ),
      replicationServerInstanceType: Type.String({
        minLength: 0,
        maxLength: 255,
        description:
          'Request to configure the Replication Server instance type during Replication Settings template creation.',
      }),
      replicationServersSecurityGroupsIDs: Type.Array(SecurityGroupIDSchema, {
        minItems: 0,
        maxItems: 32,
        description:
          'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
      }),
      stagingAreaSubnetId: Type.String({
        pattern: '^subnet-[0-9a-fA-F]{8,}$',
        minLength: 0,
        maxLength: 255,
        description:
          'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
      }),
      stagingAreaTags: Type.Record(Type.String(), TagValueSchema, {
        description:
          'Request to configure Staging Area tags during Replication Settings template creation.',
      }),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          description: 'Request to configure tags during Replication Settings template creation.',
        }),
      ),
      useDedicatedReplicationServer: Type.Boolean({
        description:
          'Request to use Dedicated Replication Servers during Replication Settings template creation.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
