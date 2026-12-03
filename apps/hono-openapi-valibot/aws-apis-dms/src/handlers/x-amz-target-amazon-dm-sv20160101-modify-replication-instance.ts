import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  InsufficientResourceCapacityFaultSchema,
  StorageQuotaExceededFaultSchema,
  ModifyReplicationInstanceResponseSchema,
  ModifyReplicationInstanceMessageSchema,
  UpgradeDependencyFailureFaultSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101ModifyReplicationInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance',
  describeRoute({
    operationId: 'ModifyReplicationInstance',
    description:
      '<p>Modifies the replication instance to apply new settings. You can change one or more parameters by specifying these parameters and the new values in the request.</p> <p>Some settings are applied during the maintenance window.</p> <p/>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ModifyReplicationInstanceResponseSchema) },
        },
      },
      '480': {
        description: 'AccessDeniedFault',
        content: { 'application/json': { schema: resolver(AccessDeniedFaultSchema) } },
      },
      '481': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '482': {
        description: 'ResourceAlreadyExistsFault',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsFaultSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '484': {
        description: 'InsufficientResourceCapacityFault',
        content: {
          'application/json': { schema: resolver(InsufficientResourceCapacityFaultSchema) },
        },
      },
      '485': {
        description: 'StorageQuotaExceededFault',
        content: { 'application/json': { schema: resolver(StorageQuotaExceededFaultSchema) } },
      },
      '486': {
        description: 'UpgradeDependencyFailureFault',
        content: { 'application/json': { schema: resolver(UpgradeDependencyFailureFaultSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.ModifyReplicationInstance'),
    }),
  ),
  validator('json', ModifyReplicationInstanceMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
