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
  StartLoggingRequestSchema,
  StartLoggingResponseSchema,
  StringSchema,
  TrailNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101StartloggingModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Startlogging = new Elysia()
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
    StartLoggingRequest: StartLoggingRequestSchema,
    StartLoggingResponse: StartLoggingResponseSchema,
    String: StringSchema,
    TrailNotFoundException: TrailNotFoundExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartLogging',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101StartloggingModel.StartLoggingHeaders,
      body: 'StartLoggingRequest',
      response: {
        200: 'StartLoggingResponse',
        480: 'CloudTrailARNInvalidException',
        481: 'ConflictException',
        482: 'TrailNotFoundException',
        483: 'InvalidTrailNameException',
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
          'Starts the recording of Amazon Web Services API calls and log file delivery for a trail. For a trail that is enabled in all regions, this operation must be called from the region in which the trail was created. This operation cannot be called on the shadow trails (replicated trails in other regions) of a trail that is enabled in all regions.',
        operationId: 'StartLogging',
      },
    },
  )
