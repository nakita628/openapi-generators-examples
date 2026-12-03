import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountAlreadyRegisteredExceptionSchema,
  AccountIdSchema,
  AccountNotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ConstraintViolationExceptionSchema,
  InvalidInputExceptionSchema,
  RegisterDelegatedAdministratorRequestSchema,
  ServiceExceptionSchema,
  ServicePrincipalSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128RegisterdelegatedadministratorModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Registerdelegatedadministrator = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountAlreadyRegisteredException: AccountAlreadyRegisteredExceptionSchema,
    AccountId: AccountIdSchema,
    AccountNotFoundException: AccountNotFoundExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    RegisterDelegatedAdministratorRequest: RegisterDelegatedAdministratorRequestSchema,
    ServiceException: ServiceExceptionSchema,
    ServicePrincipal: ServicePrincipalSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorganizationsv20161128RegisterdelegatedadministratorModel.RegisterDelegatedAdministratorHeaders,
      body: 'RegisterDelegatedAdministratorRequest',
      response: {
        200: t.Void(),
        480: 'AccessDeniedException',
        481: 'AccountAlreadyRegisteredException',
        482: 'AccountNotFoundException',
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
          '<p>Enables the specified member account to administer the Organizations features of the specified Amazon Web Services service. It grants read-only access to Organizations service data. The account still requires IAM permissions to access and administer the Amazon Web Services service.</p> <p>You can run this action only for Amazon Web Services services that support this feature. For a current list of services that support it, see the column <i>Supports Delegated Administrator</i> in the table at <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services_list.html">Amazon Web Services Services that you can use with Organizations</a> in the <i>Organizations User Guide.</i> </p> <p>This operation can be called only from the organization\'s management account.</p>',
        operationId: 'RegisterDelegatedAdministrator',
      },
    },
  )
