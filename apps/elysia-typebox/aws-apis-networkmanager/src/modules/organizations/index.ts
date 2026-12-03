import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  AccountStatusSchema,
  AccountStatusListSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ListOrganizationServiceAccessStatusResponseSchema,
  NextTokenSchema,
  OrganizationAwsServiceAccessStatusSchema,
  OrganizationIdSchema,
  OrganizationStatusSchema,
  SLRDeploymentStatusSchema,
  ServiceQuotaExceededExceptionSchema,
  StartOrganizationServiceAccessUpdateResponseSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    AccountStatus: AccountStatusSchema,
    AccountStatusList: AccountStatusListSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListOrganizationServiceAccessStatusResponse: ListOrganizationServiceAccessStatusResponseSchema,
    NextToken: NextTokenSchema,
    OrganizationAwsServiceAccessStatus: OrganizationAwsServiceAccessStatusSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationStatus: OrganizationStatusSchema,
    SLRDeploymentStatus: SLRDeploymentStatusSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StartOrganizationServiceAccessUpdateResponse:
      StartOrganizationServiceAccessUpdateResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/organizations/service-access', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OrganizationsModel.ListOrganizationServiceAccessStatusQuery,
    headers: OrganizationsModel.ListOrganizationServiceAccessStatusHeaders,
    response: { 200: 'ListOrganizationServiceAccessStatusResponse' },
    detail: {
      tags: [],
      description:
        'Gets the status of the Service Linked Role (SLR) deployment for the accounts in a given Amazon Web Services Organization.',
      operationId: 'ListOrganizationServiceAccessStatus',
    },
  })
  .post('/organizations/service-access', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrganizationsModel.StartOrganizationServiceAccessUpdateHeaders,
    body: OrganizationsModel.StartOrganizationServiceAccessUpdateBody,
    response: {
      200: 'StartOrganizationServiceAccessUpdateResponse',
      480: 'ValidationException',
      481: 'ServiceQuotaExceededException',
      482: 'AccessDeniedException',
      483: 'ConflictException',
      484: 'ThrottlingException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Enables the Network Manager service for an Amazon Web Services Organization. This can only be called by a management account within the organization. ',
      operationId: 'StartOrganizationServiceAccessUpdate',
    },
  })
