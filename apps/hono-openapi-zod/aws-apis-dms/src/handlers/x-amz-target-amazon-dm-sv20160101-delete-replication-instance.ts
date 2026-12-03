import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DeleteReplicationInstance'),
    }),
  ),
  validator('json', DeleteReplicationInstanceMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
