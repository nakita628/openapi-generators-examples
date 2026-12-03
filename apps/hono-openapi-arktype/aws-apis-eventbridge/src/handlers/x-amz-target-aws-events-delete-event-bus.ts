import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSEvents.DeleteEventBus'",
    }),
  ),
  validator('json', DeleteEventBusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
