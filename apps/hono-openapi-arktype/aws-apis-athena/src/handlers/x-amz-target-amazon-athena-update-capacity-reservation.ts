import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  UpdateCapacityReservationOutputSchema,
  UpdateCapacityReservationInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaUpdateCapacityReservationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdateCapacityReservation',
  describeRoute({
    operationId: 'UpdateCapacityReservation',
    description:
      'Updates the number of requested data processing units for the capacity reservation with the specified name.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateCapacityReservationOutputSchema) },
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
      'x-amz-target': "'AmazonAthena.UpdateCapacityReservation'",
    }),
  ),
  validator('json', UpdateCapacityReservationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
