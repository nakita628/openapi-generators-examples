import { Elysia } from 'elysia'
import {
  CapacityReservationNameSchema,
  DeleteCapacityReservationInputSchema,
  DeleteCapacityReservationOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaDeletecapacityreservationModel } from './model'

export const xAmzTargetAmazonathenaDeletecapacityreservation = new Elysia()
  .model({
    CapacityReservationName: CapacityReservationNameSchema,
    DeleteCapacityReservationInput: DeleteCapacityReservationInputSchema,
    DeleteCapacityReservationOutput: DeleteCapacityReservationOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.DeleteCapacityReservation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaDeletecapacityreservationModel.DeleteCapacityReservationHeaders,
    body: 'DeleteCapacityReservationInput',
    response: {
      200: 'DeleteCapacityReservationOutput',
      480: 'InvalidRequestException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a cancelled capacity reservation. A reservation must be cancelled before it can be deleted. A deleted reservation is immediately removed from your account and can no longer be referenced, including by its ARN. A deleted reservation cannot be called by <code>GetCapacityReservation</code>, and deleted reservations do not appear in the output of <code>ListCapacityReservations</code>.',
      operationId: 'DeleteCapacityReservation',
    },
  })
