import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  AccountNotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ConstraintViolationExceptionSchema,
  InvalidInputExceptionSchema,
  MasterCannotLeaveOrganizationExceptionSchema,
  RemoveAccountFromOrganizationRequestSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128RemoveaccountfromorganizationModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Removeaccountfromorganization = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    AccountNotFoundException: AccountNotFoundExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MasterCannotLeaveOrganizationException: MasterCannotLeaveOrganizationExceptionSchema,
    RemoveAccountFromOrganizationRequest: RemoveAccountFromOrganizationRequestSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorganizationsv20161128RemoveaccountfromorganizationModel.RemoveAccountFromOrganizationHeaders,
      body: 'RemoveAccountFromOrganizationRequest',
      response: {
        200: t.Void(),
        480: 'AccessDeniedException',
        481: 'AccountNotFoundException',
        482: 'AWSOrganizationsNotInUseException',
        483: 'ConcurrentModificationException',
        484: 'ConstraintViolationException',
        485: 'InvalidInputException',
        486: 'MasterCannotLeaveOrganizationException',
        487: 'ServiceException',
        488: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          "<p>Removes the specified account from the organization.</p> <p>The removed account becomes a standalone account that isn't a member of any organization. It's no longer subject to any policies and is responsible for its own bill payments. The organization's management account is no longer charged for any expenses accrued by the member account after it's removed from the organization.</p> <p>This operation can be called only from the organization's management account. Member accounts can remove themselves with <a>LeaveOrganization</a> instead.</p> <important> <ul> <li> <p>You can remove an account from your organization only if the account is configured with the information required to operate as a standalone account. When you create an account in an organization using the Organizations console, API, or CLI commands, the information required of standalone accounts is <i>not</i> automatically collected. For an account that you want to make standalone, you must choose a support plan, provide and verify the required contact information, and provide a current payment method. Amazon Web Services uses the payment method to charge for any billable (not free tier) Amazon Web Services activity that occurs while the account isn't attached to an organization. To remove an account that doesn't yet have this information, you must sign in as the member account and follow the steps at <a href=\"https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_remove.html#leave-without-all-info\"> To leave an organization when all required account information has not yet been provided</a> in the <i>Organizations User Guide.</i> </p> </li> <li> <p>The account that you want to leave must not be a delegated administrator account for any Amazon Web Services service enabled for your organization. If the account is a delegated administrator, you must first change the delegated administrator account to another account that is remaining in the organization.</p> </li> <li> <p>After the account leaves the organization, all tags that were attached to the account object in the organization are deleted. Amazon Web Services accounts outside of an organization do not support tags.</p> </li> </ul> </important>",
        operationId: 'RemoveAccountFromOrganization',
      },
    },
  )
