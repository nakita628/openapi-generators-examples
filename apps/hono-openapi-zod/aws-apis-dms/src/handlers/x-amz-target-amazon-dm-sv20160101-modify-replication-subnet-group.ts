import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundFaultSchema,
  AccessDeniedFaultSchema,
  ResourceQuotaExceededFaultSchema,
  ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema,
  InvalidSubnetSchema,
  ModifyReplicationSubnetGroupResponseSchema,
  ModifyReplicationSubnetGroupMessageSchema,
  SubnetAlreadyInUseSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101ModifyReplicationSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup',
  describeRoute({
    operationId: 'ModifyReplicationSubnetGroup',
    description: 'Modifies the settings for the specified replication subnet group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ModifyReplicationSubnetGroupResponseSchema) },
        },
      },
      '480': {
        description: 'AccessDeniedFault',
        content: { 'application/json': { schema: resolver(AccessDeniedFaultSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '482': {
        description: 'ResourceQuotaExceededFault',
        content: { 'application/json': { schema: resolver(ResourceQuotaExceededFaultSchema) } },
      },
      '483': {
        description: 'SubnetAlreadyInUse',
        content: { 'application/json': { schema: resolver(SubnetAlreadyInUseSchema) } },
      },
      '484': {
        description: 'ReplicationSubnetGroupDoesNotCoverEnoughAZs',
        content: {
          'application/json': {
            schema: resolver(ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema),
          },
        },
      },
      '485': {
        description: 'InvalidSubnet',
        content: { 'application/json': { schema: resolver(InvalidSubnetSchema) } },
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
      'x-amz-target': z.literal('AmazonDMSv20160101.ModifyReplicationSubnetGroup'),
    }),
  ),
  validator('json', ModifyReplicationSubnetGroupMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
