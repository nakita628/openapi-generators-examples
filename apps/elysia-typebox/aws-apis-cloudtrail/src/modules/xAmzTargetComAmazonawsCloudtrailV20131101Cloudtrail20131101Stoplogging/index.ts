import { Elysia } from 'elysia'
import {
  CloudTrailARNInvalidExceptionSchema,
  ConflictExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  InvalidHomeRegionExceptionSchema,
  InvalidTrailNameExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StopLoggingRequestSchema,
  StopLoggingResponseSchema,
  StringSchema,
  TrailNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101StoploggingModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Stoplogging = new Elysia()
  .model({
    CloudTrailARNInvalidException: CloudTrailARNInvalidExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InsufficientDependencyServiceAccessPermissionException:
      InsufficientDependencyServiceAccessPermissionExceptionSchema,
    InvalidHomeRegionException: InvalidHomeRegionExceptionSchema,
    InvalidTrailNameException: InvalidTrailNameExceptionSchema,
    NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
    NotOrganizationMasterAccountException: NotOrganizationMasterAccountExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    StopLoggingRequest: StopLoggingRequestSchema,
    StopLoggingResponse: StopLoggingResponseSchema,
    String: StringSchema,
    TrailNotFoundException: TrailNotFoundExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopLogging',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101StoploggingModel.StopLoggingHeaders,
      body: 'StopLoggingRequest',
      response: {
        200: 'StopLoggingResponse',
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
          'Suspends the recording of Amazon Web Services API calls and log file delivery for the specified trail. Under most circumstances, there is no need to use this action. You can update a trail without stopping it first. This action is the only way to stop recording. For a trail enabled in all regions, this operation must be called from the region in which the trail was created, or an <code>InvalidHomeRegionException</code> will occur. This operation cannot be called on the shadow trails (replicated trails in other regions) of a trail enabled in all regions.',
        operationId: 'StopLogging',
      },
    },
  )
