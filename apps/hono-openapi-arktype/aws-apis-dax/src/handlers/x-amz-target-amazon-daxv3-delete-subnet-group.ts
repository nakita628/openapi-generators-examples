import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SubnetGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  DeleteSubnetGroupResponseSchema,
  DeleteSubnetGroupRequestSchema,
  SubnetGroupInUseFaultSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3DeleteSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup',
  describeRoute({
    operationId: 'DeleteSubnetGroup',
    description:
      '<p>Deletes a subnet group.</p> <note> <p>You cannot delete a subnet group if it is associated with any DAX clusters.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteSubnetGroupResponseSchema) } },
      },
      '480': {
        description: 'SubnetGroupInUseFault',
        content: { 'application/json': { schema: resolver(SubnetGroupInUseFaultSchema) } },
      },
      '481': {
        description: 'SubnetGroupNotFoundFault',
        content: { 'application/json': { schema: resolver(SubnetGroupNotFoundFaultSchema) } },
      },
      '482': {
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
      'x-amz-target': "'AmazonDAXV3.DeleteSubnetGroup'",
    }),
  ),
  validator('json', DeleteSubnetGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
