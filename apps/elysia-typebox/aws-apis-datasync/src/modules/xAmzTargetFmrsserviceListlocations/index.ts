import { Elysia } from 'elysia'
import {
  FilterAttributeValueSchema,
  FilterValuesSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  ListLocationsRequestSchema,
  ListLocationsResponseSchema,
  LocationArnSchema,
  LocationFilterSchema,
  LocationFilterNameSchema,
  LocationFiltersSchema,
  LocationListSchema,
  LocationListEntrySchema,
  LocationUriSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OperatorSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceListlocationsModel } from './model'

export const xAmzTargetFmrsserviceListlocations = new Elysia()
  .model({
    FilterAttributeValue: FilterAttributeValueSchema,
    FilterValues: FilterValuesSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListLocationsRequest: ListLocationsRequestSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    LocationArn: LocationArnSchema,
    LocationFilter: LocationFilterSchema,
    LocationFilterName: LocationFilterNameSchema,
    LocationFilters: LocationFiltersSchema,
    LocationList: LocationListSchema,
    LocationListEntry: LocationListEntrySchema,
    LocationUri: LocationUriSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Operator: OperatorSchema,
  })
  .post('/#X-Amz-Target=FmrsService.ListLocations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetFmrsserviceListlocationsModel.ListLocationsQuery,
    headers: XAmzTargetFmrsserviceListlocationsModel.ListLocationsHeaders,
    body: 'ListLocationsRequest',
    response: {
      200: 'ListLocationsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of source and destination locations.</p> <p>If you have more locations than are returned in a response (that is, the response returns only a truncated list of your agents), the response contains a token that you can specify in your next request to fetch the next page of locations.</p>',
      operationId: 'ListLocations',
    },
  })
