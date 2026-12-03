import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  InternalServerErrorSchema,
  ListOpsItemRelatedItemsRequestSchema,
  ListOpsItemRelatedItemsResponseSchema,
  OpsItemIdSchema,
  OpsItemIdentitySchema,
  OpsItemInvalidParameterExceptionSchema,
  OpsItemRelatedItemAssociationIdSchema,
  OpsItemRelatedItemAssociationResourceTypeSchema,
  OpsItemRelatedItemAssociationResourceUriSchema,
  OpsItemRelatedItemAssociationTypeSchema,
  OpsItemRelatedItemSummariesSchema,
  OpsItemRelatedItemSummarySchema,
  OpsItemRelatedItemsFilterSchema,
  OpsItemRelatedItemsFilterKeySchema,
  OpsItemRelatedItemsFilterOperatorSchema,
  OpsItemRelatedItemsFilterValueSchema,
  OpsItemRelatedItemsFilterValuesSchema,
  OpsItemRelatedItemsFiltersSchema,
  OpsItemRelatedItemsMaxResultsSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmListopsitemrelateditemsModel } from './model'

export const xAmzTargetAmazonssmListopsitemrelateditems = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    InternalServerError: InternalServerErrorSchema,
    ListOpsItemRelatedItemsRequest: ListOpsItemRelatedItemsRequestSchema,
    ListOpsItemRelatedItemsResponse: ListOpsItemRelatedItemsResponseSchema,
    OpsItemId: OpsItemIdSchema,
    OpsItemIdentity: OpsItemIdentitySchema,
    OpsItemInvalidParameterException: OpsItemInvalidParameterExceptionSchema,
    OpsItemRelatedItemAssociationId: OpsItemRelatedItemAssociationIdSchema,
    OpsItemRelatedItemAssociationResourceType: OpsItemRelatedItemAssociationResourceTypeSchema,
    OpsItemRelatedItemAssociationResourceUri: OpsItemRelatedItemAssociationResourceUriSchema,
    OpsItemRelatedItemAssociationType: OpsItemRelatedItemAssociationTypeSchema,
    OpsItemRelatedItemSummaries: OpsItemRelatedItemSummariesSchema,
    OpsItemRelatedItemSummary: OpsItemRelatedItemSummarySchema,
    OpsItemRelatedItemsFilter: OpsItemRelatedItemsFilterSchema,
    OpsItemRelatedItemsFilterKey: OpsItemRelatedItemsFilterKeySchema,
    OpsItemRelatedItemsFilterOperator: OpsItemRelatedItemsFilterOperatorSchema,
    OpsItemRelatedItemsFilterValue: OpsItemRelatedItemsFilterValueSchema,
    OpsItemRelatedItemsFilterValues: OpsItemRelatedItemsFilterValuesSchema,
    OpsItemRelatedItemsFilters: OpsItemRelatedItemsFiltersSchema,
    OpsItemRelatedItemsMaxResults: OpsItemRelatedItemsMaxResultsSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonssmListopsitemrelateditemsModel.ListOpsItemRelatedItemsQuery,
    headers: XAmzTargetAmazonssmListopsitemrelateditemsModel.ListOpsItemRelatedItemsHeaders,
    body: 'ListOpsItemRelatedItemsRequest',
    response: {
      200: 'ListOpsItemRelatedItemsResponse',
      480: 'InternalServerError',
      481: 'OpsItemInvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        'Lists all related-item resources associated with a Systems Manager OpsCenter OpsItem. OpsCenter is a capability of Amazon Web Services Systems Manager.',
      operationId: 'ListOpsItemRelatedItems',
    },
  })
