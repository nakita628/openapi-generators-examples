import { Elysia } from 'elysia'
import {
  Base62IdSchema,
  DescriptionSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  ListResourceSetsRequestSchema,
  ListResourceSetsResponseSchema,
  NameSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ResourceSetStatusSchema,
  ResourceSetSummarySchema,
  ResourceSetSummaryListSchema,
  TimeStampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101ListresourcesetsModel } from './model'

export const xAmzTargetAwsfms20180101Listresourcesets = new Elysia()
  .model({
    Base62Id: Base62IdSchema,
    Description: DescriptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ListResourceSetsRequest: ListResourceSetsRequestSchema,
    ListResourceSetsResponse: ListResourceSetsResponseSchema,
    Name: NameSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceSetStatus: ResourceSetStatusSchema,
    ResourceSetSummary: ResourceSetSummarySchema,
    ResourceSetSummaryList: ResourceSetSummaryListSchema,
    TimeStamp: TimeStampSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.ListResourceSets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101ListresourcesetsModel.ListResourceSetsHeaders,
    body: 'ListResourceSetsRequest',
    response: {
      200: 'ListResourceSetsResponse',
      480: 'InvalidOperationException',
      481: 'InvalidInputException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description: 'Returns an array of <code>ResourceSetSummary</code> objects.',
      operationId: 'ListResourceSets',
    },
  })
