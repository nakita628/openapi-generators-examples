import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(ReplicationConfigurationSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      'associateDefaultSecurityGroup?': type('boolean').describe(
        'Update replication configuration associate default Application Migration Service Security group request.',
      ),
      'bandwidthThrottling?': type('number.integer >= 0').describe(
        'Update replication configuration bandwidth throttling request.',
      ),
      'createPublicIP?': type('boolean').describe(
        'Update replication configuration create Public IP request.',
      ),
      'dataPlaneRouting?': type("'PRIVATE_IP' | 'PUBLIC_IP'").describe(
        'Update replication configuration data plane routing request.',
      ),
      'defaultLargeStagingDiskType?': type("'GP2' | 'ST1' | 'GP3'").describe(
        'Update replication configuration use default large Staging Disk type request.',
      ),
      'ebsEncryption?': type("'DEFAULT' | 'CUSTOM'").describe(
        'Update replication configuration EBS encryption request.',
      ),
      'ebsEncryptionKeyArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Update replication configuration EBS encryption key ARN request.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Update replication configuration name request.'),
      'replicatedDisks?': type(type(ReplicationConfigurationReplicatedDiskSchema).array())
        .and(type('0 <= unknown[] <= 60'))
        .describe('Update replication configuration replicated disks request.'),
      'replicationServerInstanceType?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Update replication configuration Replication Server instance type request.'),
      'replicationServersSecurityGroupsIDs?': type(type(SecurityGroupIDSchema).array())
        .and(type('0 <= unknown[] <= 32'))
        .describe(
          'Update replication configuration Replication Server Security Groups IDs request.',
        ),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Update replication configuration Source Server ID request.'),
      'stagingAreaSubnetId?': type('string')
        .and(/^subnet-[0-9a-fA-F]{8,}$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Update replication configuration Staging Area subnet request.'),
      'stagingAreaTags?': type({ '[string]': TagValueSchema }).describe(
        'Update replication configuration Staging Area Tags request.',
      ),
      'useDedicatedReplicationServer?': type('boolean').describe(
        'Update replication configuration use dedicated Replication Server request.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
