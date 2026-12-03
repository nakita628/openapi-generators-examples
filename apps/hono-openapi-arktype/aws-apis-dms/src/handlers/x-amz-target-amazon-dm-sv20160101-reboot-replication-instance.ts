import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.RebootReplicationInstance'",
    }),
  ),
  validator('json', RebootReplicationInstanceMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
