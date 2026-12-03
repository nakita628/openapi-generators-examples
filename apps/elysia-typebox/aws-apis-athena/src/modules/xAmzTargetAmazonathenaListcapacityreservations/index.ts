import { Elysia } from 'elysia'
import {
  AllocatedDpusIntegerSchema,
  CapacityAllocationSchema,
  CapacityAllocationStatusSchema,
  CapacityReservationSchema,
  CapacityReservationNameSchema,
  CapacityReservationStatusSchema,
  CapacityReservationsListSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListCapacityReservationsInputSchema,
  ListCapacityReservationsOutputSchema,
  MaxCapacityReservationsCountSchema,
  StringSchema,
  TargetDpusIntegerSchema,
  TimestampSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListcapacityreservationsModel } from './model'

export const xAmzTargetAmazonathenaListcapacityreservations = new Elysia()
  .model({
    AllocatedDpusInteger: AllocatedDpusIntegerSchema,
    CapacityAllocation: CapacityAllocationSchema,
    CapacityAllocationStatus: CapacityAllocationStatusSchema,
    CapacityReservation: CapacityReservationSchema,
    CapacityReservationName: CapacityReservationNameSchema,
    CapacityReservationStatus: CapacityReservationStatusSchema,
    CapacityReservationsList: CapacityReservationsListSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListCapacityReservationsInput: ListCapacityReservationsInputSchema,
    ListCapacityReservationsOutput: ListCapacityReservationsOutputSchema,
    MaxCapacityReservationsCount: MaxCapacityReservationsCountSchema,
    String: StringSchema,
    TargetDpusInteger: TargetDpusIntegerSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListCapacityReservations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListcapacityreservationsModel.ListCapacityReservationsQuery,
    headers: XAmzTargetAmazonathenaListcapacityreservationsModel.ListCapacityReservationsHeaders,
    body: 'ListCapacityReservationsInput',
    response: {
      200: 'ListCapacityReservationsOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Lists the capacity reservations for the current account.',
      operationId: 'ListCapacityReservations',
    },
  })
