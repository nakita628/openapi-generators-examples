import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDAXV3.CreateSubnetGroup'),
    }),
  ),
  validator('json', CreateSubnetGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
