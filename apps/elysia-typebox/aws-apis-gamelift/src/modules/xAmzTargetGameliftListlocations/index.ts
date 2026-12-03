import { Elysia } from 'elysia'
import {
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ListLocationsInputSchema,
  ListLocationsLimitSchema,
  ListLocationsOutputSchema,
  LocationArnModelSchema,
  LocationFilterSchema,
  LocationFilterListSchema,
  LocationModelSchema,
  LocationModelListSchema,
  LocationStringModelSchema,
  NonZeroAndMaxStringSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftListlocationsModel } from './model'

export const xAmzTargetGameliftListlocations = new Elysia()
  .model({
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListLocationsInput: ListLocationsInputSchema,
    ListLocationsLimit: ListLocationsLimitSchema,
    ListLocationsOutput: ListLocationsOutputSchema,
    LocationArnModel: LocationArnModelSchema,
    LocationFilter: LocationFilterSchema,
    LocationFilterList: LocationFilterListSchema,
    LocationModel: LocationModelSchema,
    LocationModelList: LocationModelListSchema,
    LocationStringModel: LocationStringModelSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.ListLocations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetGameliftListlocationsModel.ListLocationsQuery,
    headers: XAmzTargetGameliftListlocationsModel.ListLocationsHeaders,
    body: 'ListLocationsInput',
    response: {
      200: 'ListLocationsOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Lists all custom and Amazon Web Services locations.',
      operationId: 'ListLocations',
    },
  })
