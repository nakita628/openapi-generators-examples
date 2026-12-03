import { Elysia } from 'elysia'
import {
  CloudTrailARNInvalidExceptionSchema,
  InsightSelectorSchema,
  InsightSelectorsSchema,
  InsightTypeSchema,
  InsufficientEncryptionPolicyExceptionSchema,
  InsufficientS3BucketPolicyExceptionSchema,
  InvalidHomeRegionExceptionSchema,
  InvalidInsightSelectorsExceptionSchema,
  InvalidTrailNameExceptionSchema,
  KmsExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  OperationNotPermittedExceptionSchema,
  PutInsightSelectorsRequestSchema,
  PutInsightSelectorsResponseSchema,
  S3BucketDoesNotExistExceptionSchema,
  StringSchema,
  TrailNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101PutinsightselectorsModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Putinsightselectors =
  new Elysia()
    .model({
      CloudTrailARNInvalidException: CloudTrailARNInvalidExceptionSchema,
      InsightSelector: InsightSelectorSchema,
      InsightSelectors: InsightSelectorsSchema,
      InsightType: InsightTypeSchema,
      InsufficientEncryptionPolicyException: InsufficientEncryptionPolicyExceptionSchema,
      InsufficientS3BucketPolicyException: InsufficientS3BucketPolicyExceptionSchema,
      InvalidHomeRegionException: InvalidHomeRegionExceptionSchema,
      InvalidInsightSelectorsException: InvalidInsightSelectorsExceptionSchema,
      InvalidTrailNameException: InvalidTrailNameExceptionSchema,
      KmsException: KmsExceptionSchema,
      NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
      NotOrganizationMasterAccountException: NotOrganizationMasterAccountExceptionSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      PutInsightSelectorsRequest: PutInsightSelectorsRequestSchema,
      PutInsightSelectorsResponse: PutInsightSelectorsResponseSchema,
      S3BucketDoesNotExistException: S3BucketDoesNotExistExceptionSchema,
      String: StringSchema,
      TrailNotFoundException: TrailNotFoundExceptionSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutInsightSelectors',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101PutinsightselectorsModel.PutInsightSelectorsHeaders,
        body: 'PutInsightSelectorsRequest',
        response: {
          200: 'PutInsightSelectorsResponse',
          480: 'TrailNotFoundException',
          481: 'InvalidTrailNameException',
          482: 'CloudTrailARNInvalidException',
          483: 'InvalidHomeRegionException',
          484: 'InvalidInsightSelectorsException',
          485: 'InsufficientS3BucketPolicyException',
          486: 'InsufficientEncryptionPolicyException',
          487: 'S3BucketDoesNotExistException',
          488: 'KmsException',
          489: 'UnsupportedOperationException',
          490: 'OperationNotPermittedException',
          491: 'NotOrganizationMasterAccountException',
          492: 'NoManagementAccountSLRExistsException',
        },
        detail: {
          tags: [],
          description:
            'Lets you enable Insights event logging by specifying the Insights selectors that you want to enable on an existing trail. You also use <code>PutInsightSelectors</code> to turn off Insights event logging, by passing an empty list of insight types. The valid Insights event types in this release are <code>ApiErrorRateInsight</code> and <code>ApiCallRateInsight</code>.',
          operationId: 'PutInsightSelectors',
        },
      },
    )
