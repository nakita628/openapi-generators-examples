import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      associateDefaultSecurityGroup: z
        .boolean()
        .meta({
          description:
            'Update replication configuration associate default Application Migration Service Security group request.',
        })
        .exactOptional(),
      bandwidthThrottling: z
        .int()
        .min(0)
        .meta({ description: 'Update replication configuration bandwidth throttling request.' })
        .exactOptional(),
      createPublicIP: z
        .boolean()
        .meta({ description: 'Update replication configuration create Public IP request.' })
        .exactOptional(),
      dataPlaneRouting: z
        .enum(['PRIVATE_IP', 'PUBLIC_IP'])
        .meta({ description: 'Update replication configuration data plane routing request.' })
        .exactOptional(),
      defaultLargeStagingDiskType: z
        .enum(['GP2', 'ST1', 'GP3'])
        .meta({
          description:
            'Update replication configuration use default large Staging Disk type request.',
        })
        .exactOptional(),
      ebsEncryption: z
        .enum(['DEFAULT', 'CUSTOM'])
        .meta({ description: 'Update replication configuration EBS encryption request.' })
        .exactOptional(),
      ebsEncryptionKeyArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({ description: 'Update replication configuration EBS encryption key ARN request.' })
        .exactOptional(),
      name: z
        .string()
        .min(0)
        .max(128)
        .meta({ description: 'Update replication configuration name request.' })
        .exactOptional(),
      replicatedDisks: z
        .array(ReplicationConfigurationReplicatedDiskSchema)
        .min(0)
        .max(60)
        .meta({ description: 'Update replication configuration replicated disks request.' })
        .exactOptional(),
      replicationServerInstanceType: z
        .string()
        .min(0)
        .max(255)
        .meta({
          description: 'Update replication configuration Replication Server instance type request.',
        })
        .exactOptional(),
      replicationServersSecurityGroupsIDs: z
        .array(SecurityGroupIDSchema)
        .min(0)
        .max(32)
        .meta({
          description:
            'Update replication configuration Replication Server Security Groups IDs request.',
        })
        .exactOptional(),
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({ description: 'Update replication configuration Source Server ID request.' }),
      stagingAreaSubnetId: z
        .string()
        .regex(/^subnet-[0-9a-fA-F]{8,}$/)
        .min(0)
        .max(255)
        .meta({ description: 'Update replication configuration Staging Area subnet request.' })
        .exactOptional(),
      stagingAreaTags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Update replication configuration Staging Area Tags request.' })
        .exactOptional(),
      useDedicatedReplicationServer: z
        .boolean()
        .meta({
          description: 'Update replication configuration use dedicated Replication Server request.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
