import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DateTimeSchema,
  IncidentIdSchema,
  InternalServerExceptionSchema,
  ListPagesByContactRequestSchema,
  ListPagesByContactResultSchema,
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
import { XAmzTargetSsmcontactsListpagesbycontactModel } from './model'

export const xAmzTargetSsmcontactsListpagesbycontact = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DateTime: DateTimeSchema,
    IncidentId: IncidentIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListPagesByContactRequest: ListPagesByContactRequestSchema,
    ListPagesByContactResult: ListPagesByContactResultSchema,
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
  .post('/#X-Amz-Target=SSMContacts.ListPagesByContact', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSsmcontactsListpagesbycontactModel.ListPagesByContactQuery,
    headers: XAmzTargetSsmcontactsListpagesbycontactModel.ListPagesByContactHeaders,
    body: 'ListPagesByContactRequest',
    response: {
      200: 'ListPagesByContactResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: "Lists the engagements to a contact's contact channels.",
      operationId: 'ListPagesByContact',
    },
  })
