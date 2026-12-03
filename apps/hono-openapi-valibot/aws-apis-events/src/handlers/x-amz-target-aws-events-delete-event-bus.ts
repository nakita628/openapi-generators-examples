import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSEvents.DeleteEventBus'),
    }),
  ),
  validator('json', DeleteEventBusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
