import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DisableOrganizationAdminAccountResponseSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { AdminAdminaccountidModel } from './model'

export const adminAdminaccountid = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DisableOrganizationAdminAccountResponse: DisableOrganizationAdminAccountResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .delete('/admin#adminAccountId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminAdminaccountidModel.DisableOrganizationAdminAccountQuery,
    headers: AdminAdminaccountidModel.DisableOrganizationAdminAccountHeaders,
    response: {
      200: 'DisableOrganizationAdminAccountResponse',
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
        'Disables an account as the delegated Amazon Macie administrator account for an organization in Organizations.',
      operationId: 'DisableOrganizationAdminAccount',
    },
  })
