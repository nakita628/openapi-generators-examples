import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonAthena.UpdateCapacityReservation'),
    }),
  ),
  validator('json', UpdateCapacityReservationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
