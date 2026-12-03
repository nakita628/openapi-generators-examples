import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateSchema,
  FailureReasonSchema,
  FilterSummarySchema,
  FiltersSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListFiltersRequestSchema,
  ListFiltersResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListfiltersModel } from './model'

export const xAmzTargetAmazonpersonalizeListfilters = new Elysia()
  .model({
    Arn: ArnSchema,
    Date: DateSchema,
    FailureReason: FailureReasonSchema,
    FilterSummary: FilterSummarySchema,
    Filters: FiltersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListFiltersRequest: ListFiltersRequestSchema,
    ListFiltersResponse: ListFiltersResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.ListFilters', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonpersonalizeListfiltersModel.ListFiltersQuery,
    headers: XAmzTargetAmazonpersonalizeListfiltersModel.ListFiltersHeaders,
    body: 'ListFiltersRequest',
    response: {
      200: 'ListFiltersResponse',
      480: 'InvalidInputException',
      481: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description: 'Lists all filters that belong to a given dataset group.',
      operationId: 'ListFilters',
    },
  })
