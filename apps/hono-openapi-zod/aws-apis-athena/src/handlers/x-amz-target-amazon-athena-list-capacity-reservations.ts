import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListCapacityReservationsOutputSchema,
  ListCapacityReservationsInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaListCapacityReservationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListCapacityReservations',
  describeRoute({
    operationId: 'ListCapacityReservations',
    description: 'Lists the capacity reservations for the current account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListCapacityReservationsOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AmazonAthena.ListCapacityReservations'),
    }),
  ),
  validator('json', ListCapacityReservationsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
