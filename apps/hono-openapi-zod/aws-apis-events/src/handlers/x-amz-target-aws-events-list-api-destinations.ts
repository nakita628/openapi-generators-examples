import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalExceptionSchema,
  ListApiDestinationsResponseSchema,
  ListApiDestinationsRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsListApiDestinationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListApiDestinations',
  describeRoute({
    operationId: 'ListApiDestinations',
    description: 'Retrieves a list of API destination in the account in the current Region.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListApiDestinationsResponseSchema) } },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSEvents.ListApiDestinations'),
    }),
  ),
  validator('json', ListApiDestinationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
