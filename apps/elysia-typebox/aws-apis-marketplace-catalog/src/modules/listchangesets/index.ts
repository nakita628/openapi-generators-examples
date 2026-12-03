import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  ChangeSetNameSchema,
  ChangeSetSummaryListSchema,
  ChangeSetSummaryListItemSchema,
  ChangeStatusSchema,
  DateTimeISO8601Schema,
  FailureCodeSchema,
  FilterSchema,
  FilterNameSchema,
  FilterValueContentSchema,
  InternalServiceExceptionSchema,
  ListChangeSetsResponseSchema,
  NextTokenSchema,
  ResourceIdSchema,
  ResourceIdListSchema,
  SortBySchema,
  SortOrderSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  ValueListSchema,
} from '../../components/schemas'
import { ListchangesetsModel } from './model'

export const listchangesets = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChangeSetName: ChangeSetNameSchema,
    ChangeSetSummaryList: ChangeSetSummaryListSchema,
    ChangeSetSummaryListItem: ChangeSetSummaryListItemSchema,
    ChangeStatus: ChangeStatusSchema,
    DateTimeISO8601: DateTimeISO8601Schema,
    FailureCode: FailureCodeSchema,
    Filter: FilterSchema,
    FilterName: FilterNameSchema,
    FilterValueContent: FilterValueContentSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ListChangeSetsResponse: ListChangeSetsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceId: ResourceIdSchema,
    ResourceIdList: ResourceIdListSchema,
    SortBy: SortBySchema,
    SortOrder: SortOrderSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    ValueList: ValueListSchema,
  })
  .post('/ListChangeSets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListchangesetsModel.ListChangeSetsQuery,
    headers: ListchangesetsModel.ListChangeSetsHeaders,
    body: ListchangesetsModel.ListChangeSetsBody,
    response: {
      200: 'ListChangeSetsResponse',
      480: 'InternalServiceException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the list of change sets owned by the account being used to make the call. You can filter this list by providing any combination of <code>entityId</code>, <code>ChangeSetName</code>, and status. If you provide more than one filter, the API operation applies a logical AND between the filters.</p> <p>You can describe a change during the 60-day request history retention period for API calls.</p>',
      operationId: 'ListChangeSets',
    },
  })
