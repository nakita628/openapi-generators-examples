import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(ReplicationConfigurationTemplateSchema) },
        },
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
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      arn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('Update replication configuration template ARN request.'),
        ),
      ),
      associateDefaultSecurityGroup: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Update replication configuration template associate default Application Migration Service Security group request.',
          ),
        ),
      ),
      bandwidthThrottling: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Update replication configuration template bandwidth throttling request.'),
        ),
      ),
      createPublicIP: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Update replication configuration template create Public IP request.'),
        ),
      ),
      dataPlaneRouting: v.optional(
        v.pipe(
          v.picklist(['PRIVATE_IP', 'PUBLIC_IP']),
          v.description('Update replication configuration template data plane routing request.'),
        ),
      ),
      defaultLargeStagingDiskType: v.optional(
        v.pipe(
          v.picklist(['GP2', 'ST1', 'GP3']),
          v.description(
            'Update replication configuration template use default large Staging Disk type request.',
          ),
        ),
      ),
      ebsEncryption: v.optional(
        v.pipe(
          v.picklist(['DEFAULT', 'CUSTOM']),
          v.description('Update replication configuration template EBS encryption request.'),
        ),
      ),
      ebsEncryptionKeyArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'Update replication configuration template EBS encryption key ARN request.',
          ),
        ),
      ),
      replicationConfigurationTemplateID: v.pipe(
        v.pipe(v.string(), v.regex(/^rct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description('Update replication configuration template template ID request.'),
      ),
      replicationServerInstanceType: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
          v.description(
            'Update replication configuration template Replication Server instance type request.',
          ),
        ),
      ),
      replicationServersSecurityGroupsIDs: v.optional(
        v.pipe(
          v.pipe(v.array(SecurityGroupIDSchema), v.minLength(0), v.maxLength(32)),
          v.description(
            'Update replication configuration template Replication Server Security groups IDs request.',
          ),
        ),
      ),
      stagingAreaSubnetId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^subnet-[0-9a-fA-F]{8,}$/),
            v.minCodePoints(0),
            v.maxCodePoints(255),
          ),
          v.description(
            'Update replication configuration template Staging Area subnet ID request.',
          ),
        ),
      ),
      stagingAreaTags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('Update replication configuration template Staging Area Tags request.'),
        ),
      ),
      useDedicatedReplicationServer: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Update replication configuration template use dedicated Replication Server request.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
