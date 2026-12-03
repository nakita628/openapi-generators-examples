import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonAthena.UpdateCapacityReservation'),
    }),
  ),
  validator('json', UpdateCapacityReservationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
