import { Elysia } from 'elysia'
import {
  BooleanSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  ListIdSchema,
  ListProtocolsListsRequestSchema,
  ListProtocolsListsResponseSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ProtocolSchema,
  ProtocolsListSchema,
  ProtocolsListDataSummarySchema,
  ProtocolsListsDataSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101ListprotocolslistsModel } from './model'

export const xAmzTargetAwsfms20180101Listprotocolslists = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ListId: ListIdSchema,
    ListProtocolsListsRequest: ListProtocolsListsRequestSchema,
    ListProtocolsListsResponse: ListProtocolsListsResponseSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    Protocol: ProtocolSchema,
    ProtocolsList: ProtocolsListSchema,
    ProtocolsListDataSummary: ProtocolsListDataSummarySchema,
    ProtocolsListsData: ProtocolsListsDataSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsfms20180101ListprotocolslistsModel.ListProtocolsListsQuery,
    headers: XAmzTargetAwsfms20180101ListprotocolslistsModel.ListProtocolsListsHeaders,
    body: 'ListProtocolsListsRequest',
    response: {
      200: 'ListProtocolsListsResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidOperationException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description: 'Returns an array of <code>ProtocolsListDataSummary</code> objects.',
      operationId: 'ListProtocolsLists',
    },
  })
