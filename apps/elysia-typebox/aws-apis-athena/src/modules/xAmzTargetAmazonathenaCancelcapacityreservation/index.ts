import { Elysia } from 'elysia'
import {
  CancelCapacityReservationInputSchema,
  CancelCapacityReservationOutputSchema,
  CapacityReservationNameSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaCancelcapacityreservationModel } from './model'

export const xAmzTargetAmazonathenaCancelcapacityreservation = new Elysia()
  .model({
    CancelCapacityReservationInput: CancelCapacityReservationInputSchema,
    CancelCapacityReservationOutput: CancelCapacityReservationOutputSchema,
    CapacityReservationName: CapacityReservationNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.CancelCapacityReservation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaCancelcapacityreservationModel.CancelCapacityReservationHeaders,
    body: 'CancelCapacityReservationInput',
    response: {
      200: 'CancelCapacityReservationOutput',
      480: 'InvalidRequestException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Cancels the capacity reservation with the specified name. Cancelled reservations remain in your account and will be deleted 45 days after cancellation. During the 45 days, you cannot re-purpose or reuse a reservation that has been cancelled, but you can refer to its tags and view it for historical reference. ',
      operationId: 'CancelCapacityReservation',
    },
  })
