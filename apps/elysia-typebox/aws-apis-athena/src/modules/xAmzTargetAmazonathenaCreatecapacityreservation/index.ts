import { Elysia } from 'elysia'
import {
  CapacityReservationNameSchema,
  CreateCapacityReservationInputSchema,
  CreateCapacityReservationOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TargetDpusIntegerSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaCreatecapacityreservationModel } from './model'

export const xAmzTargetAmazonathenaCreatecapacityreservation = new Elysia()
  .model({
    CapacityReservationName: CapacityReservationNameSchema,
    CreateCapacityReservationInput: CreateCapacityReservationInputSchema,
    CreateCapacityReservationOutput: CreateCapacityReservationOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TargetDpusInteger: TargetDpusIntegerSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.CreateCapacityReservation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaCreatecapacityreservationModel.CreateCapacityReservationHeaders,
    body: 'CreateCapacityReservationInput',
    response: {
      200: 'CreateCapacityReservationOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Creates a capacity reservation with the specified name and number of requested data processing units.',
      operationId: 'CreateCapacityReservation',
    },
  })
