import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SubnetGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  SubnetQuotaExceededFaultSchema,
  InvalidSubnetSchema,
  UpdateSubnetGroupResponseSchema,
  UpdateSubnetGroupRequestSchema,
  SubnetInUseSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3UpdateSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup',
  describeRoute({
    operationId: 'UpdateSubnetGroup',
    description: 'Modifies an existing subnet group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateSubnetGroupResponseSchema) } },
      },
      '480': {
        description: 'SubnetGroupNotFoundFault',
        content: { 'application/json': { schema: resolver(SubnetGroupNotFoundFaultSchema) } },
      },
      '481': {
        description: 'SubnetQuotaExceededFault',
        content: { 'application/json': { schema: resolver(SubnetQuotaExceededFaultSchema) } },
      },
      '482': {
        description: 'SubnetInUse',
        content: { 'application/json': { schema: resolver(SubnetInUseSchema) } },
      },
      '483': {
        description: 'InvalidSubnet',
        content: { 'application/json': { schema: resolver(InvalidSubnetSchema) } },
      },
      '484': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: { 'application/json': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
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
      'x-amz-target': z.literal('AmazonDAXV3.UpdateSubnetGroup'),
    }),
  ),
  validator('json', UpdateSubnetGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
