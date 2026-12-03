import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  AccountNotFoundExceptionSchema,
  AccountNotRegisteredExceptionSchema,
  ConstraintViolationExceptionSchema,
  DelegatedServiceSchema,
  DelegatedServicesSchema,
  InvalidInputExceptionSchema,
  ListDelegatedServicesForAccountRequestSchema,
  ListDelegatedServicesForAccountResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ServiceExceptionSchema,
  ServicePrincipalSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListdelegatedservicesforaccountModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listdelegatedservicesforaccount = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    AccountNotFoundException: AccountNotFoundExceptionSchema,
    AccountNotRegisteredException: AccountNotRegisteredExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    DelegatedService: DelegatedServiceSchema,
    DelegatedServices: DelegatedServicesSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListDelegatedServicesForAccountRequest: ListDelegatedServicesForAccountRequestSchema,
    ListDelegatedServicesForAccountResponse: ListDelegatedServicesForAccountResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ServiceException: ServiceExceptionSchema,
    ServicePrincipal: ServicePrincipalSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsorganizationsv20161128ListdelegatedservicesforaccountModel.ListDelegatedServicesForAccountQuery,
      headers:
        XAmzTargetAwsorganizationsv20161128ListdelegatedservicesforaccountModel.ListDelegatedServicesForAccountHeaders,
      body: 'ListDelegatedServicesForAccountRequest',
      response: {
        200: 'ListDelegatedServicesForAccountResponse',
        480: 'AccessDeniedException',
        481: 'AccountNotFoundException',
        482: 'AccountNotRegisteredException',
        483: 'AWSOrganizationsNotInUseException',
        484: 'ConstraintViolationException',
        485: 'InvalidInputException',
        486: 'TooManyRequestsException',
        487: 'ServiceException',
        488: 'UnsupportedAPIEndpointException',
      },
      detail: {
        tags: [],
        description:
          "<p>List the Amazon Web Services services for which the specified account is a delegated administrator.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
        operationId: 'ListDelegatedServicesForAccount',
      },
    },
  )
