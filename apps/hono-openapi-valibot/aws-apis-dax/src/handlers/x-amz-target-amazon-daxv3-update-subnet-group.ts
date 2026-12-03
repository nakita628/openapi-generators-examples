import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDAXV3.UpdateSubnetGroup'),
    }),
  ),
  validator('json', UpdateSubnetGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
