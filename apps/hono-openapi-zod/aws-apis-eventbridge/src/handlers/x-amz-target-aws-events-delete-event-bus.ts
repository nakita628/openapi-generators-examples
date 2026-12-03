import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ConcurrentModificationExceptionSchema,
  InternalExceptionSchema,
  DeleteEventBusRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsDeleteEventBusHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeleteEventBus',
  describeRoute({
    operationId: 'DeleteEventBus',
    description:
      "Deletes the specified custom event bus or partner event bus. All rules associated with this event bus need to be deleted. You can't delete your account's default event bus.",
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': z.literal('AWSEvents.DeleteEventBus'),
    }),
  ),
  validator('json', DeleteEventBusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
