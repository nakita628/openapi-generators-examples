import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.CreateSubnetGroup'",
    }),
  ),
  validator('json', CreateSubnetGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
