import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDAXV3.DeleteSubnetGroup'),
    }),
  ),
  validator('json', DeleteSubnetGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
