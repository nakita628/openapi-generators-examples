import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AdminAccountSchema,
  AdminStatusSchema,
  ConflictExceptionSchema,
  DescribeOrganizationConfigurationResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  InternalServerExceptionSchema,
  ListOrganizationAdminAccountsResponseSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateOrganizationConfigurationResponseSchema,
  ValidationExceptionSchema,
  BooleanSchema,
  ListOfAdminAccountSchema,
  StringSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AdminAccount: AdminAccountSchema,
    AdminStatus: AdminStatusSchema,
    ConflictException: ConflictExceptionSchema,
    DescribeOrganizationConfigurationResponse: DescribeOrganizationConfigurationResponseSchema,
    EnableOrganizationAdminAccountResponse: EnableOrganizationAdminAccountResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListOrganizationAdminAccountsResponse: ListOrganizationAdminAccountsResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateOrganizationConfigurationResponse: UpdateOrganizationConfigurationResponseSchema,
    ValidationException: ValidationExceptionSchema,
    Boolean: BooleanSchema,
    ListOfAdminAccount: ListOfAdminAccountSchema,
    String: StringSchema,
  })
  .get('/admin/configuration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AdminModel.DescribeOrganizationConfigurationHeaders,
    response: {
      200: 'DescribeOrganizationConfigurationResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the Amazon Macie configuration settings for an organization in Organizations.',
      operationId: 'DescribeOrganizationConfiguration',
    },
  })
  .patch('/admin/configuration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminModel.UpdateOrganizationConfigurationHeaders,
    body: AdminModel.UpdateOrganizationConfigurationBody,
    response: {
      200: 'UpdateOrganizationConfigurationResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Updates the Amazon Macie configuration settings for an organization in Organizations.',
      operationId: 'UpdateOrganizationConfiguration',
    },
  })
  .get('/admin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminModel.ListOrganizationAdminAccountsQuery,
    headers: AdminModel.ListOrganizationAdminAccountsHeaders,
    response: {
      200: 'ListOrganizationAdminAccountsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves information about the delegated Amazon Macie administrator account for an organization in Organizations.',
      operationId: 'ListOrganizationAdminAccounts',
    },
  })
  .post('/admin', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminModel.EnableOrganizationAdminAccountHeaders,
    body: AdminModel.EnableOrganizationAdminAccountBody,
    response: {
      200: 'EnableOrganizationAdminAccountResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Designates an account as the delegated Amazon Macie administrator account for an organization in Organizations.',
      operationId: 'EnableOrganizationAdminAccount',
    },
  })
