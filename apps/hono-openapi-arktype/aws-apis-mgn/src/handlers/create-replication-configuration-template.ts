import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(ReplicationConfigurationTemplateSchema) },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      associateDefaultSecurityGroup: type('boolean').describe(
        'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
      ),
      bandwidthThrottling: type('number.integer >= 0').describe(
        'Request to configure bandwidth throttling during Replication Settings template creation.',
      ),
      createPublicIP: type('boolean').describe(
        'Request to create Public IP during Replication Settings template creation.',
      ),
      dataPlaneRouting: type("'PRIVATE_IP' | 'PUBLIC_IP'").describe(
        'Request to configure data plane routing during Replication Settings template creation.',
      ),
      defaultLargeStagingDiskType: type("'GP2' | 'ST1' | 'GP3'").describe(
        'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
      ),
      ebsEncryption: type("'DEFAULT' | 'CUSTOM'").describe(
        'Request to configure EBS encryption during Replication Settings template creation.',
      ),
      'ebsEncryptionKeyArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'Request to configure an EBS encryption key during Replication Settings template creation.',
        ),
      replicationServerInstanceType: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Request to configure the Replication Server instance type during Replication Settings template creation.',
        ),
      replicationServersSecurityGroupsIDs: type(type(SecurityGroupIDSchema).array())
        .and(type('0 <= unknown[] <= 32'))
        .describe(
          'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
        ),
      stagingAreaSubnetId: type('string')
        .and(/^subnet-[0-9a-fA-F]{8,}$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
        ),
      stagingAreaTags: type({ '[string]': TagValueSchema }).describe(
        'Request to configure Staging Area tags during Replication Settings template creation.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Request to configure tags during Replication Settings template creation.',
      ),
      useDedicatedReplicationServer: type('boolean').describe(
        'Request to use Dedicated Replication Servers during Replication Settings template creation.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
