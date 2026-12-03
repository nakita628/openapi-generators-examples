import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ActivateEventSourceRequestSchema,
  ResourceNotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InvalidStateExceptionSchema,
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
} from '../components'

export const xAmzTargetAwsEventsActivateEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ActivateEventSource',
  describeRoute({
    operationId: 'ActivateEventSource',
    description:
      'Activates a partner event source that has been deactivated. Once activated, your matching event bus will start receiving events from the event source.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidStateException',
        content: { 'application/json': { schema: resolver(InvalidStateExceptionSchema) } },
      },
      '483': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '484': {
        description: 'OperationDisabledException',
        content: { 'application/json': { schema: resolver(OperationDisabledExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSEvents.ActivateEventSource'),
    }),
  ),
  validator('json', ActivateEventSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
