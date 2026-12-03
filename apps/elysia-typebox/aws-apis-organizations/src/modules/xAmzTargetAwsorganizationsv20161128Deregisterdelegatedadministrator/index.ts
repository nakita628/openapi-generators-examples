import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  AccountNotFoundExceptionSchema,
  AccountNotRegisteredExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ConstraintViolationExceptionSchema,
  DeregisterDelegatedAdministratorRequestSchema,
  InvalidInputExceptionSchema,
  ServiceExceptionSchema,
  ServicePrincipalSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DeregisterdelegatedadministratorModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Deregisterdelegatedadministrator = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    AccountNotFoundException: AccountNotFoundExceptionSchema,
    AccountNotRegisteredException: AccountNotRegisteredExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    DeregisterDelegatedAdministratorRequest: DeregisterDelegatedAdministratorRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServicePrincipal: ServicePrincipalSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorganizationsv20161128DeregisterdelegatedadministratorModel.DeregisterDelegatedAdministratorHeaders,
      body: 'DeregisterDelegatedAdministratorRequest',
      response: {
        200: t.Void(),
        480: 'AccessDeniedException',
        481: 'AccountNotFoundException',
        482: 'AccountNotRegisteredException',
        483: 'AWSOrganizationsNotInUseException',
        484: 'ConcurrentModificationException',
        485: 'ConstraintViolationException',
        486: 'InvalidInputException',
        487: 'TooManyRequestsException',
        488: 'ServiceException',
        489: 'UnsupportedAPIEndpointException',
      },
      detail: {
        tags: [],
        description:
          '<p>Removes the specified member Amazon Web Services account as a delegated administrator for the specified Amazon Web Services service.</p> <important> <p>Deregistering a delegated administrator can have unintended impacts on the functionality of the enabled Amazon Web Services service. See the documentation for the enabled service before you deregister a delegated administrator so that you understand any potential impacts.</p> </important> <p>You can run this action only for Amazon Web Services services that support this feature. For a current list of services that support it, see the column <i>Supports Delegated Administrator</i> in the table at <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services_list.html">Amazon Web Services Services that you can use with Organizations</a> in the <i>Organizations User Guide.</i> </p> <p>This operation can be called only from the organization\'s management account.</p>',
        operationId: 'DeregisterDelegatedAdministrator',
      },
    },
  )
