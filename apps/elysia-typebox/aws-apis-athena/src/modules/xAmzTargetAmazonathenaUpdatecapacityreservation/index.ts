import { Elysia } from 'elysia'
import {
  CapacityReservationNameSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  TargetDpusIntegerSchema,
  UpdateCapacityReservationInputSchema,
  UpdateCapacityReservationOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaUpdatecapacityreservationModel } from './model'

export const xAmzTargetAmazonathenaUpdatecapacityreservation = new Elysia()
  .model({
    CapacityReservationName: CapacityReservationNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    TargetDpusInteger: TargetDpusIntegerSchema,
    UpdateCapacityReservationInput: UpdateCapacityReservationInputSchema,
    UpdateCapacityReservationOutput: UpdateCapacityReservationOutputSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.UpdateCapacityReservation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaUpdatecapacityreservationModel.UpdateCapacityReservationHeaders,
    body: 'UpdateCapacityReservationInput',
    response: {
      200: 'UpdateCapacityReservationOutput',
      480: 'InvalidRequestException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Updates the number of requested data processing units for the capacity reservation with the specified name.',
      operationId: 'UpdateCapacityReservation',
    },
  })
