import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
  TagValueSchema,
  AccessDeniedExceptionSchema,
  ReplicationConfigurationTemplateSchema,
  SecurityGroupIDSchema,
} from '../components'

export const createReplicationConfigurationTemplateHandler = new Hono().post(
  '/CreateReplicationConfigurationTemplate',
  describeRoute({
    operationId: 'CreateReplicationConfigurationTemplate',
    description: 'Creates a new ReplicationConfigurationTemplate.',
    responses: {
      '201': {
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
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '482': {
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
        associateDefaultSecurityGroup: Schema.Boolean.annotate({
          description:
            'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
        }),
        bandwidthThrottling: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
        ).annotate({
          description:
            'Request to configure bandwidth throttling during Replication Settings template creation.',
        }),
        createPublicIP: Schema.Boolean.annotate({
          description: 'Request to create Public IP during Replication Settings template creation.',
        }),
        dataPlaneRouting: Schema.Literals(['PRIVATE_IP', 'PUBLIC_IP']).annotate({
          description:
            'Request to configure data plane routing during Replication Settings template creation.',
        }),
        defaultLargeStagingDiskType: Schema.Literals(['GP2', 'ST1', 'GP3']).annotate({
          description:
            'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
        }),
        ebsEncryption: Schema.Literals(['DEFAULT', 'CUSTOM']).annotate({
          description:
            'Request to configure EBS encryption during Replication Settings template creation.',
        }),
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
              'Request to configure an EBS encryption key during Replication Settings template creation.',
          }),
        ),
        replicationServerInstanceType: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'Request to configure the Replication Server instance type during Replication Settings template creation.',
        }),
        replicationServersSecurityGroupsIDs: Schema.Array(SecurityGroupIDSchema)
          .check(Schema.isMinLength(0), Schema.isMaxLength(32))
          .annotate({
            description:
              'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
          }),
        stagingAreaSubnetId: Schema.String.check(
          Schema.isPattern(/^subnet-[0-9a-fA-F]{8,}$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
        }),
        stagingAreaTags: Schema.Record(Schema.String, TagValueSchema).annotate({
          description:
            'Request to configure Staging Area tags during Replication Settings template creation.',
        }),
        tags: Schema.optionalKey(
          Schema.Record(Schema.String, TagValueSchema).annotate({
            description: 'Request to configure tags during Replication Settings template creation.',
          }),
        ),
        useDedicatedReplicationServer: Schema.Boolean.annotate({
          description:
            'Request to use Dedicated Replication Servers during Replication Settings template creation.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
