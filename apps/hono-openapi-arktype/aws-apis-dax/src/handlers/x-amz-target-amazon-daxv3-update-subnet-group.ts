import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.UpdateSubnetGroup'",
    }),
  ),
  validator('json', UpdateSubnetGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
