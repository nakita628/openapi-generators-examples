import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  TagValueSchema,
  AccessDeniedExceptionSchema,
  ReplicationConfigurationTemplateSchema,
  SecurityGroupIDSchema,
} from '../components'

export const updateReplicationConfigurationTemplateHandler = new Hono().post(
  '/UpdateReplicationConfigurationTemplate',
  describeRoute({
    operationId: 'UpdateReplicationConfigurationTemplate',
    description: 'Updates multiple ReplicationConfigurationTemplates by ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReplicationConfigurationTemplateSchema)),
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
        arn: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'Update replication configuration template ARN request.' }),
        ),
        associateDefaultSecurityGroup: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Update replication configuration template associate default Application Migration Service Security group request.',
          }),
        ),
        bandwidthThrottling: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'Update replication configuration template bandwidth throttling request.',
          }),
        ),
        createPublicIP: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Update replication configuration template create Public IP request.',
          }),
        ),
        dataPlaneRouting: Schema.optionalKey(
          Schema.Literals(['PRIVATE_IP', 'PUBLIC_IP']).annotate({
            description: 'Update replication configuration template data plane routing request.',
          }),
        ),
        defaultLargeStagingDiskType: Schema.optionalKey(
          Schema.Literals(['GP2', 'ST1', 'GP3']).annotate({
            description:
              'Update replication configuration template use default large Staging Disk type request.',
          }),
        ),
        ebsEncryption: Schema.optionalKey(
          Schema.Literals(['DEFAULT', 'CUSTOM']).annotate({
            description: 'Update replication configuration template EBS encryption request.',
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
            description:
              'Update replication configuration template EBS encryption key ARN request.',
          }),
        ),
        replicationConfigurationTemplateID: Schema.String.check(
          Schema.isPattern(/^rct-[0-9a-zA-Z]{17}$/),
          Schema.makeFilter((input) => [...input].length === 21, {
            expected: 'a string of 21 characters',
          }),
        ).annotate({
          description: 'Update replication configuration template template ID request.',
        }),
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
              'Update replication configuration template Replication Server instance type request.',
          }),
        ),
        replicationServersSecurityGroupsIDs: Schema.optionalKey(
          Schema.Array(SecurityGroupIDSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(32))
            .annotate({
              description:
                'Update replication configuration template Replication Server Security groups IDs request.',
            }),
        ),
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
            description:
              'Update replication configuration template Staging Area subnet ID request.',
          }),
        ),
        stagingAreaTags: Schema.optionalKey(
          Schema.Record(Schema.String, TagValueSchema).annotate({
            description: 'Update replication configuration template Staging Area Tags request.',
          }),
        ),
        useDedicatedReplicationServer: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Update replication configuration template use dedicated Replication Server request.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
