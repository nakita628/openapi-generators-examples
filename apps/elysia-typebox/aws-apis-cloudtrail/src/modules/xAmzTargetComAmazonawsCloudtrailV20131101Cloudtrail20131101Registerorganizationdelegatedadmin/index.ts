import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AccountNotFoundExceptionSchema,
  AccountRegisteredExceptionSchema,
  CannotDelegateManagementAccountExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  ConflictExceptionSchema,
  DelegatedAdminAccountLimitExceededExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  InvalidParameterExceptionSchema,
  NotOrganizationManagementAccountExceptionSchema,
  OperationNotPermittedExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  RegisterOrganizationDelegatedAdminRequestSchema,
  RegisterOrganizationDelegatedAdminResponseSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101RegisterorganizationdelegatedadminModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Registerorganizationdelegatedadmin =
  new Elysia()
    .model({
      AccountId: AccountIdSchema,
      AccountNotFoundException: AccountNotFoundExceptionSchema,
      AccountRegisteredException: AccountRegisteredExceptionSchema,
      CannotDelegateManagementAccountException: CannotDelegateManagementAccountExceptionSchema,
      CloudTrailAccessNotEnabledException: CloudTrailAccessNotEnabledExceptionSchema,
      ConflictException: ConflictExceptionSchema,
      DelegatedAdminAccountLimitExceededException:
        DelegatedAdminAccountLimitExceededExceptionSchema,
      InsufficientDependencyServiceAccessPermissionException:
        InsufficientDependencyServiceAccessPermissionExceptionSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      NotOrganizationManagementAccountException: NotOrganizationManagementAccountExceptionSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      OrganizationNotInAllFeaturesModeException: OrganizationNotInAllFeaturesModeExceptionSchema,
      OrganizationsNotInUseException: OrganizationsNotInUseExceptionSchema,
      RegisterOrganizationDelegatedAdminRequest: RegisterOrganizationDelegatedAdminRequestSchema,
      RegisterOrganizationDelegatedAdminResponse: RegisterOrganizationDelegatedAdminResponseSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RegisterOrganizationDelegatedAdmin',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101RegisterorganizationdelegatedadminModel.RegisterOrganizationDelegatedAdminHeaders,
        body: 'RegisterOrganizationDelegatedAdminRequest',
        response: {
          200: 'RegisterOrganizationDelegatedAdminResponse',
          480: 'AccountRegisteredException',
          481: 'AccountNotFoundException',
          482: 'InsufficientDependencyServiceAccessPermissionException',
          483: 'InvalidParameterException',
          484: 'CannotDelegateManagementAccountException',
          485: 'CloudTrailAccessNotEnabledException',
          486: 'ConflictException',
          487: 'DelegatedAdminAccountLimitExceededException',
          488: 'NotOrganizationManagementAccountException',
          489: 'OrganizationNotInAllFeaturesModeException',
          490: 'OrganizationsNotInUseException',
          491: 'UnsupportedOperationException',
          492: 'OperationNotPermittedException',
        },
        detail: {
          tags: [],
          description:
            'Registers an organization’s member account as the CloudTrail delegated administrator.',
          operationId: 'RegisterOrganizationDelegatedAdmin',
        },
      },
    )
