import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DateTimeSchema,
  IncidentIdSchema,
  InternalServerExceptionSchema,
  ListPagesByEngagementRequestSchema,
  ListPagesByEngagementResultSchema,
  MaxResultsSchema,
  PageSchema,
  PagesListSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  SenderSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsListpagesbyengagementModel } from './model'

export const xAmzTargetSsmcontactsListpagesbyengagement = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DateTime: DateTimeSchema,
    IncidentId: IncidentIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListPagesByEngagementRequest: ListPagesByEngagementRequestSchema,
    ListPagesByEngagementResult: ListPagesByEngagementResultSchema,
    MaxResults: MaxResultsSchema,
    Page: PageSchema,
    PagesList: PagesListSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Sender: SenderSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.ListPagesByEngagement', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSsmcontactsListpagesbyengagementModel.ListPagesByEngagementQuery,
    headers: XAmzTargetSsmcontactsListpagesbyengagementModel.ListPagesByEngagementHeaders,
    body: 'ListPagesByEngagementRequest',
    response: {
      200: 'ListPagesByEngagementResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists the engagements to contact channels that occurred by engaging a contact.',
      operationId: 'ListPagesByEngagement',
    },
  })
