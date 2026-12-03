import { Elysia } from 'elysia'
import {
  CloudTrailARNInvalidExceptionSchema,
  ConflictExceptionSchema,
  DeleteTrailRequestSchema,
  DeleteTrailResponseSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  InvalidHomeRegionExceptionSchema,
  InvalidTrailNameExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StringSchema,
  TrailNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DeletetrailModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Deletetrail = new Elysia()
  .model({
    CloudTrailARNInvalidException: CloudTrailARNInvalidExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteTrailRequest: DeleteTrailRequestSchema,
    DeleteTrailResponse: DeleteTrailResponseSchema,
    InsufficientDependencyServiceAccessPermissionException:
      InsufficientDependencyServiceAccessPermissionExceptionSchema,
    InvalidHomeRegionException: InvalidHomeRegionExceptionSchema,
    InvalidTrailNameException: InvalidTrailNameExceptionSchema,
    NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
    NotOrganizationMasterAccountException: NotOrganizationMasterAccountExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    String: StringSchema,
    TrailNotFoundException: TrailNotFoundExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteTrail',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DeletetrailModel.DeleteTrailHeaders,
      body: 'DeleteTrailRequest',
      response: {
        200: 'DeleteTrailResponse',
        480: 'TrailNotFoundException',
        481: 'InvalidTrailNameException',
        482: 'CloudTrailARNInvalidException',
        483: 'ConflictException',
        484: 'InvalidHomeRegionException',
        485: 'UnsupportedOperationException',
        486: 'OperationNotPermittedException',
        487: 'NotOrganizationMasterAccountException',
        488: 'NoManagementAccountSLRExistsException',
        489: 'InsufficientDependencyServiceAccessPermissionException',
      },
      detail: {
        tags: [],
        description:
          'Deletes a trail. This operation must be called from the region in which the trail was created. <code>DeleteTrail</code> cannot be called on the shadow trails (replicated trails in other regions) of a trail that is enabled in all regions.',
        operationId: 'DeleteTrail',
      },
    },
  )
