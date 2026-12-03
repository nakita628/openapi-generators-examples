import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AccountNotFoundExceptionSchema,
  AccountNotRegisteredExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  ConflictExceptionSchema,
  DeregisterOrganizationDelegatedAdminRequestSchema,
  DeregisterOrganizationDelegatedAdminResponseSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  InvalidParameterExceptionSchema,
  NotOrganizationManagementAccountExceptionSchema,
  OperationNotPermittedExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DeregisterorganizationdelegatedadminModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Deregisterorganizationdelegatedadmin =
  new Elysia()
    .model({
      AccountId: AccountIdSchema,
      AccountNotFoundException: AccountNotFoundExceptionSchema,
      AccountNotRegisteredException: AccountNotRegisteredExceptionSchema,
      CloudTrailAccessNotEnabledException: CloudTrailAccessNotEnabledExceptionSchema,
      ConflictException: ConflictExceptionSchema,
      DeregisterOrganizationDelegatedAdminRequest:
        DeregisterOrganizationDelegatedAdminRequestSchema,
      DeregisterOrganizationDelegatedAdminResponse:
        DeregisterOrganizationDelegatedAdminResponseSchema,
      InsufficientDependencyServiceAccessPermissionException:
        InsufficientDependencyServiceAccessPermissionExceptionSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      NotOrganizationManagementAccountException: NotOrganizationManagementAccountExceptionSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      OrganizationNotInAllFeaturesModeException: OrganizationNotInAllFeaturesModeExceptionSchema,
      OrganizationsNotInUseException: OrganizationsNotInUseExceptionSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeregisterOrganizationDelegatedAdmin',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DeregisterorganizationdelegatedadminModel.DeregisterOrganizationDelegatedAdminHeaders,
        body: 'DeregisterOrganizationDelegatedAdminRequest',
        response: {
          200: 'DeregisterOrganizationDelegatedAdminResponse',
          480: 'AccountNotFoundException',
          481: 'AccountNotRegisteredException',
          482: 'CloudTrailAccessNotEnabledException',
          483: 'ConflictException',
          484: 'InsufficientDependencyServiceAccessPermissionException',
          485: 'InvalidParameterException',
          486: 'NotOrganizationManagementAccountException',
          487: 'OrganizationNotInAllFeaturesModeException',
          488: 'OrganizationsNotInUseException',
          489: 'UnsupportedOperationException',
          490: 'OperationNotPermittedException',
        },
        detail: {
          tags: [],
          description:
            'Removes CloudTrail delegated administrator permissions from a member account in an organization.',
          operationId: 'DeregisterOrganizationDelegatedAdmin',
        },
      },
    )
