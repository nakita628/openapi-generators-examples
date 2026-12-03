import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceQuotaExceededFaultSchema,
  CreateReplicationInstanceResponseSchema,
  CreateReplicationInstanceMessageSchema,
  InsufficientResourceCapacityFaultSchema,
  StorageQuotaExceededFaultSchema,
  ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema,
  InvalidSubnetSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101CreateReplicationInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance',
  describeRoute({
    operationId: 'CreateReplicationInstance',
    description:
      '<p>Creates the replication instance using the specified parameters.</p> <p>DMS requires that your account have certain roles with appropriate permissions before you can create a replication instance. For information on the required roles, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#CHAP_Security.APIRole">Creating the IAM Roles to Use With the CLI and DMS API</a>. For information on the required permissions, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#CHAP_Security.IAMPermissions">IAM Permissions Needed to Use DMS</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateReplicationInstanceResponseSchema) },
        },
      },
      '480': {
        description: 'AccessDeniedFault',
        content: { 'application/json': { schema: resolver(AccessDeniedFaultSchema) } },
      },
      '481': {
        description: 'ResourceAlreadyExistsFault',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsFaultSchema) } },
      },
      '482': {
        description: 'InsufficientResourceCapacityFault',
        content: {
          'application/json': { schema: resolver(InsufficientResourceCapacityFaultSchema) },
        },
      },
      '483': {
        description: 'ResourceQuotaExceededFault',
        content: { 'application/json': { schema: resolver(ResourceQuotaExceededFaultSchema) } },
      },
      '484': {
        description: 'StorageQuotaExceededFault',
        content: { 'application/json': { schema: resolver(StorageQuotaExceededFaultSchema) } },
      },
      '485': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '486': {
        description: 'ReplicationSubnetGroupDoesNotCoverEnoughAZs',
        content: {
          'application/json': {
            schema: resolver(ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema),
          },
        },
      },
      '487': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '488': {
        description: 'InvalidSubnet',
        content: { 'application/json': { schema: resolver(InvalidSubnetSchema) } },
      },
      '489': {
        description: 'KMSKeyNotAccessibleFault',
        content: { 'application/json': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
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
      'x-amz-target': z.literal('AmazonDMSv20160101.CreateReplicationInstance'),
    }),
  ),
  validator('json', CreateReplicationInstanceMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
