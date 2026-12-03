import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceLinkedRoleNotFoundFaultSchema,
  CreateSubnetGroupResponseSchema,
  CreateSubnetGroupRequestSchema,
  SubnetGroupAlreadyExistsFaultSchema,
  SubnetGroupQuotaExceededFaultSchema,
  SubnetQuotaExceededFaultSchema,
  InvalidSubnetSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3CreateSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup',
  describeRoute({
    operationId: 'CreateSubnetGroup',
    description: 'Creates a new subnet group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateSubnetGroupResponseSchema) } },
      },
      '480': {
        description: 'SubnetGroupAlreadyExistsFault',
        content: { 'application/json': { schema: resolver(SubnetGroupAlreadyExistsFaultSchema) } },
      },
      '481': {
        description: 'SubnetGroupQuotaExceededFault',
        content: { 'application/json': { schema: resolver(SubnetGroupQuotaExceededFaultSchema) } },
      },
      '482': {
        description: 'SubnetQuotaExceededFault',
        content: { 'application/json': { schema: resolver(SubnetQuotaExceededFaultSchema) } },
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
      'x-amz-target': z.literal('AmazonDAXV3.CreateSubnetGroup'),
    }),
  ),
  validator('json', CreateSubnetGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
