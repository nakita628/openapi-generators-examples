import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  ValidationExceptionSchema,
  TagValueSchema,
  AccessDeniedExceptionSchema,
  SecurityGroupIDSchema,
  ReplicationConfigurationSchema,
  ReplicationConfigurationReplicatedDiskSchema,
} from '../components'

export const updateReplicationConfigurationHandler = new Hono().post(
  '/UpdateReplicationConfiguration',
  describeRoute({
    operationId: 'UpdateReplicationConfiguration',
    description: 'Allows you to update multiple ReplicationConfigurations by Source Server ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReplicationConfigurationSchema)),
          },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UninitializedAccountExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        associateDefaultSecurityGroup: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Update replication configuration associate default Application Migration Service Security group request.',
          }),
        ),
        bandwidthThrottling: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'Update replication configuration bandwidth throttling request.',
          }),
        ),
        createPublicIP: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Update replication configuration create Public IP request.',
          }),
        ),
        dataPlaneRouting: Schema.optionalKey(
          Schema.Literals(['PRIVATE_IP', 'PUBLIC_IP']).annotate({
            description: 'Update replication configuration data plane routing request.',
          }),
        ),
        defaultLargeStagingDiskType: Schema.optionalKey(
          Schema.Literals(['GP2', 'ST1', 'GP3']).annotate({
            description:
              'Update replication configuration use default large Staging Disk type request.',
          }),
        ),
        ebsEncryption: Schema.optionalKey(
          Schema.Literals(['DEFAULT', 'CUSTOM']).annotate({
            description: 'Update replication configuration EBS encryption request.',
          }),
        ),
        ebsEncryptionKeyArn: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description: 'Update replication configuration EBS encryption key ARN request.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Update replication configuration name request.' }),
        ),
        replicatedDisks: Schema.optionalKey(
          Schema.Array(ReplicationConfigurationReplicatedDiskSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(60))
            .annotate({
              description: 'Update replication configuration replicated disks request.',
            }),
        ),
        replicationServerInstanceType: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'Update replication configuration Replication Server instance type request.',
          }),
        ),
        replicationServersSecurityGroupsIDs: Schema.optionalKey(
          Schema.Array(SecurityGroupIDSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(32))
            .annotate({
              description:
                'Update replication configuration Replication Server Security Groups IDs request.',
            }),
        ),
        sourceServerID: Schema.String.check(
          Schema.isPattern(/^s-[0-9a-zA-Z]{17}$/),
          Schema.makeFilter((input) => [...input].length === 19, {
            expected: 'a string of 19 characters',
          }),
        ).annotate({ description: 'Update replication configuration Source Server ID request.' }),
        stagingAreaSubnetId: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^subnet-[0-9a-fA-F]{8,}$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Update replication configuration Staging Area subnet request.',
          }),
        ),
        stagingAreaTags: Schema.optionalKey(
          Schema.Record(Schema.String, TagValueSchema).annotate({
            description: 'Update replication configuration Staging Area Tags request.',
          }),
        ),
        useDedicatedReplicationServer: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Update replication configuration use dedicated Replication Server request.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
