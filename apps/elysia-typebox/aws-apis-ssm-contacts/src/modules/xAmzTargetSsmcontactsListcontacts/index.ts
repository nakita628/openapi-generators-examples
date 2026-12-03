import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContactSchema,
  ContactAliasSchema,
  ContactNameSchema,
  ContactTypeSchema,
  ContactsListSchema,
  InternalServerExceptionSchema,
  ListContactsRequestSchema,
  ListContactsResultSchema,
  MaxResultsSchema,
  PaginationTokenSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsListcontactsModel } from './model'

export const xAmzTargetSsmcontactsListcontacts = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Contact: ContactSchema,
    ContactAlias: ContactAliasSchema,
    ContactName: ContactNameSchema,
    ContactType: ContactTypeSchema,
    ContactsList: ContactsListSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListContactsRequest: ListContactsRequestSchema,
    ListContactsResult: ListContactsResultSchema,
    MaxResults: MaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.ListContacts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSsmcontactsListcontactsModel.ListContactsQuery,
    headers: XAmzTargetSsmcontactsListcontactsModel.ListContactsHeaders,
    body: 'ListContactsRequest',
    response: {
      200: 'ListContactsResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists all contacts and escalation plans in Incident Manager.',
      operationId: 'ListContacts',
    },
  })
