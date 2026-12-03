import { Elysia } from 'elysia'
import {
  AllocatedDpusIntegerSchema,
  CapacityAllocationSchema,
  CapacityAllocationStatusSchema,
  CapacityReservationSchema,
  CapacityReservationNameSchema,
  CapacityReservationStatusSchema,
  GetCapacityReservationInputSchema,
  GetCapacityReservationOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  StringSchema,
  TargetDpusIntegerSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetcapacityreservationModel } from './model'

export const xAmzTargetAmazonathenaGetcapacityreservation = new Elysia()
  .model({
    AllocatedDpusInteger: AllocatedDpusIntegerSchema,
    CapacityAllocation: CapacityAllocationSchema,
    CapacityAllocationStatus: CapacityAllocationStatusSchema,
    CapacityReservation: CapacityReservationSchema,
    CapacityReservationName: CapacityReservationNameSchema,
    CapacityReservationStatus: CapacityReservationStatusSchema,
    GetCapacityReservationInput: GetCapacityReservationInputSchema,
    GetCapacityReservationOutput: GetCapacityReservationOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    String: StringSchema,
    TargetDpusInteger: TargetDpusIntegerSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetCapacityReservation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaGetcapacityreservationModel.GetCapacityReservationHeaders,
    body: 'GetCapacityReservationInput',
    response: {
      200: 'GetCapacityReservationOutput',
      480: 'InvalidRequestException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Returns information about the capacity reservation with the specified name.',
      operationId: 'GetCapacityReservation',
    },
  })
