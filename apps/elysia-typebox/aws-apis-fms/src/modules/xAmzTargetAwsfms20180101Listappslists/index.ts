import { Elysia } from 'elysia'
import {
  AppSchema,
  AppsListSchema,
  AppsListDataSummarySchema,
  AppsListsDataSchema,
  BooleanSchema,
  IPPortNumberSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  LimitExceededExceptionSchema,
  ListAppsListsRequestSchema,
  ListAppsListsResponseSchema,
  ListIdSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ProtocolSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101ListappslistsModel } from './model'

export const xAmzTargetAwsfms20180101Listappslists = new Elysia()
  .model({
    App: AppSchema,
    AppsList: AppsListSchema,
    AppsListDataSummary: AppsListDataSummarySchema,
    AppsListsData: AppsListsDataSchema,
    Boolean: BooleanSchema,
    IPPortNumber: IPPortNumberSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListAppsListsRequest: ListAppsListsRequestSchema,
    ListAppsListsResponse: ListAppsListsResponseSchema,
    ListId: ListIdSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    Protocol: ProtocolSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.ListAppsLists', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsfms20180101ListappslistsModel.ListAppsListsQuery,
    headers: XAmzTargetAwsfms20180101ListappslistsModel.ListAppsListsHeaders,
    body: 'ListAppsListsRequest',
    response: {
      200: 'ListAppsListsResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidOperationException',
      482: 'LimitExceededException',
      483: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description: 'Returns an array of <code>AppsListDataSummary</code> objects.',
      operationId: 'ListAppsLists',
    },
  })
