import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  DeleteEventSubscriptionResponseSchema,
  DeleteEventSubscriptionMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DeleteEventSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription',
  describeRoute({
    operationId: 'DeleteEventSubscription',
    description: ' Deletes an DMS event subscription. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteEventSubscriptionResponseSchema) },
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
      'x-amz-target': z.literal('AmazonDMSv20160101.DeleteEventSubscription'),
    }),
  ),
  validator('json', DeleteEventSubscriptionMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
