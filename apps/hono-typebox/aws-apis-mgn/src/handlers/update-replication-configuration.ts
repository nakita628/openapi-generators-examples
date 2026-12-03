import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagValueSchema,
  SecurityGroupIDSchema,
  ReplicationConfigurationReplicatedDiskSchema,
} from '../components'

export const updateReplicationConfigurationHandler = new Hono().post(
  '/UpdateReplicationConfiguration',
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
      associateDefaultSecurityGroup: Type.Optional(
        Type.Boolean({
          description:
            'Update replication configuration associate default Application Migration Service Security group request.',
        }),
      ),
      bandwidthThrottling: Type.Optional(
        Type.Integer({
          minimum: 0,
          description: 'Update replication configuration bandwidth throttling request.',
        }),
      ),
      createPublicIP: Type.Optional(
        Type.Boolean({ description: 'Update replication configuration create Public IP request.' }),
      ),
      dataPlaneRouting: Type.Optional(
        Type.Union([Type.Literal('PRIVATE_IP'), Type.Literal('PUBLIC_IP')], {
          description: 'Update replication configuration data plane routing request.',
        }),
      ),
      defaultLargeStagingDiskType: Type.Optional(
        Type.Union([Type.Literal('GP2'), Type.Literal('ST1'), Type.Literal('GP3')], {
          description:
            'Update replication configuration use default large Staging Disk type request.',
        }),
      ),
      ebsEncryption: Type.Optional(
        Type.Union([Type.Literal('DEFAULT'), Type.Literal('CUSTOM')], {
          description: 'Update replication configuration EBS encryption request.',
        }),
      ),
      ebsEncryptionKeyArn: Type.Optional(
        Type.String({
          minLength: 20,
          maxLength: 2048,
          description: 'Update replication configuration EBS encryption key ARN request.',
        }),
      ),
      name: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 128,
          description: 'Update replication configuration name request.',
        }),
      ),
      replicatedDisks: Type.Optional(
        Type.Array(ReplicationConfigurationReplicatedDiskSchema, {
          minItems: 0,
          maxItems: 60,
          description: 'Update replication configuration replicated disks request.',
        }),
      ),
      replicationServerInstanceType: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 255,
          description: 'Update replication configuration Replication Server instance type request.',
        }),
      ),
      replicationServersSecurityGroupsIDs: Type.Optional(
        Type.Array(SecurityGroupIDSchema, {
          minItems: 0,
          maxItems: 32,
          description:
            'Update replication configuration Replication Server Security Groups IDs request.',
        }),
      ),
      sourceServerID: Type.String({
        pattern: '^s-[0-9a-zA-Z]{17}$',
        minLength: 19,
        maxLength: 19,
        description: 'Update replication configuration Source Server ID request.',
      }),
      stagingAreaSubnetId: Type.Optional(
        Type.String({
          pattern: '^subnet-[0-9a-fA-F]{8,}$',
          minLength: 0,
          maxLength: 255,
          description: 'Update replication configuration Staging Area subnet request.',
        }),
      ),
      stagingAreaTags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          description: 'Update replication configuration Staging Area Tags request.',
        }),
      ),
      useDedicatedReplicationServer: Type.Optional(
        Type.Boolean({
          description: 'Update replication configuration use dedicated Replication Server request.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
