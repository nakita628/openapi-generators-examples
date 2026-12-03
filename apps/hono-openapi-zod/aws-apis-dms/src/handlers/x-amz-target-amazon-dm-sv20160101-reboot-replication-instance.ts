import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  RebootReplicationInstanceResponseSchema,
  RebootReplicationInstanceMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101RebootReplicationInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance',
  describeRoute({
    operationId: 'RebootReplicationInstance',
    description:
      'Reboots a replication instance. Rebooting results in a momentary outage, until the replication instance becomes available again.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RebootReplicationInstanceResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '481': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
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
      'x-amz-target': z.literal('AmazonDMSv20160101.RebootReplicationInstance'),
    }),
  ),
  validator('json', RebootReplicationInstanceMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
