import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      associateDefaultSecurityGroup: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Update replication configuration associate default Application Migration Service Security group request.',
          ),
        ),
      ),
      bandwidthThrottling: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Update replication configuration bandwidth throttling request.'),
        ),
      ),
      createPublicIP: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Update replication configuration create Public IP request.'),
        ),
      ),
      dataPlaneRouting: v.optional(
        v.pipe(
          v.picklist(['PRIVATE_IP', 'PUBLIC_IP']),
          v.description('Update replication configuration data plane routing request.'),
        ),
      ),
      defaultLargeStagingDiskType: v.optional(
        v.pipe(
          v.picklist(['GP2', 'ST1', 'GP3']),
          v.description(
            'Update replication configuration use default large Staging Disk type request.',
          ),
        ),
      ),
      ebsEncryption: v.optional(
        v.pipe(
          v.picklist(['DEFAULT', 'CUSTOM']),
          v.description('Update replication configuration EBS encryption request.'),
        ),
      ),
      ebsEncryptionKeyArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('Update replication configuration EBS encryption key ARN request.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description('Update replication configuration name request.'),
        ),
      ),
      replicatedDisks: v.optional(
        v.pipe(
          v.pipe(
            v.array(ReplicationConfigurationReplicatedDiskSchema),
            v.minLength(0),
            v.maxLength(60),
          ),
          v.description('Update replication configuration replicated disks request.'),
        ),
      ),
      replicationServerInstanceType: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
          v.description(
            'Update replication configuration Replication Server instance type request.',
          ),
        ),
      ),
      replicationServersSecurityGroupsIDs: v.optional(
        v.pipe(
          v.pipe(v.array(SecurityGroupIDSchema), v.minLength(0), v.maxLength(32)),
          v.description(
            'Update replication configuration Replication Server Security Groups IDs request.',
          ),
        ),
      ),
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('Update replication configuration Source Server ID request.'),
      ),
      stagingAreaSubnetId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^subnet-[0-9a-fA-F]{8,}$/),
            v.minCodePoints(0),
            v.maxCodePoints(255),
          ),
          v.description('Update replication configuration Staging Area subnet request.'),
        ),
      ),
      stagingAreaTags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('Update replication configuration Staging Area Tags request.'),
        ),
      ),
      useDedicatedReplicationServer: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Update replication configuration use dedicated Replication Server request.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
