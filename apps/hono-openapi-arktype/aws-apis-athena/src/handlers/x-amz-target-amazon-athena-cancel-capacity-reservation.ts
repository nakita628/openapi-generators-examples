import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  CancelCapacityReservationOutputSchema,
  CancelCapacityReservationInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaCancelCapacityReservationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CancelCapacityReservation',
  describeRoute({
    operationId: 'CancelCapacityReservation',
    description:
      'Cancels the capacity reservation with the specified name. Cancelled reservations remain in your account and will be deleted 45 days after cancellation. During the 45 days, you cannot re-purpose or reuse a reservation that has been cancelled, but you can refer to its tags and view it for historical reference. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CancelCapacityReservationOutputSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'AmazonAthena.CancelCapacityReservation'",
    }),
  ),
  validator('json', CancelCapacityReservationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
