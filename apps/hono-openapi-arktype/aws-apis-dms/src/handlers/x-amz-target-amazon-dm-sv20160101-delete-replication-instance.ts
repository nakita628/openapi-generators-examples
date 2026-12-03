import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  DeleteReplicationInstanceResponseSchema,
  DeleteReplicationInstanceMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DeleteReplicationInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance',
  describeRoute({
    operationId: 'DeleteReplicationInstance',
    description:
      '<p>Deletes the specified replication instance.</p> <note> <p>You must delete any migration tasks that are associated with the replication instance before you can delete it.</p> </note> <p/>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteReplicationInstanceResponseSchema) },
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
      'x-amz-target': "'AmazonDMSv20160101.DeleteReplicationInstance'",
    }),
  ),
  validator('json', DeleteReplicationInstanceMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
