import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  DeleteReplicationSubnetGroupResponseSchema,
  DeleteReplicationSubnetGroupMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DeleteReplicationSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup',
  describeRoute({
    operationId: 'DeleteReplicationSubnetGroup',
    description: 'Deletes a subnet group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteReplicationSubnetGroupResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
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
      'x-amz-target': "'AmazonDMSv20160101.DeleteReplicationSubnetGroup'",
    }),
  ),
  validator('json', DeleteReplicationSubnetGroupMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
