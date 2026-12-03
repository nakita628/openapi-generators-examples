import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CloudTrailARNInvalidExceptionSchema,
  InvalidTrailNameExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  InsufficientEncryptionPolicyExceptionSchema,
  KmsExceptionSchema,
  S3BucketDoesNotExistExceptionSchema,
  InsufficientS3BucketPolicyExceptionSchema,
  TrailNotFoundExceptionSchema,
  InvalidHomeRegionExceptionSchema,
  PutInsightSelectorsResponseSchema,
  PutInsightSelectorsRequestSchema,
  InvalidInsightSelectorsExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutInsightSelectorsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutInsightSelectors',
    describeRoute({
      operationId: 'PutInsightSelectors',
      description:
        'Lets you enable Insights event logging by specifying the Insights selectors that you want to enable on an existing trail. You also use <code>PutInsightSelectors</code> to turn off Insights event logging, by passing an empty list of insight types. The valid Insights event types in this release are <code>ApiErrorRateInsight</code> and <code>ApiCallRateInsight</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PutInsightSelectorsResponseSchema) } },
        },
        '480': {
          description: 'TrailNotFoundException',
          content: { 'application/json': { schema: resolver(TrailNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidTrailNameException',
          content: { 'application/json': { schema: resolver(InvalidTrailNameExceptionSchema) } },
        },
        '482': {
          description: 'CloudTrailARNInvalidException',
          content: {
            'application/json': { schema: resolver(CloudTrailARNInvalidExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidHomeRegionException',
          content: { 'application/json': { schema: resolver(InvalidHomeRegionExceptionSchema) } },
        },
        '484': {
          description: 'InvalidInsightSelectorsException',
          content: {
            'application/json': { schema: resolver(InvalidInsightSelectorsExceptionSchema) },
          },
        },
        '485': {
          description: 'InsufficientS3BucketPolicyException',
          content: {
            'application/json': { schema: resolver(InsufficientS3BucketPolicyExceptionSchema) },
          },
        },
        '486': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': { schema: resolver(InsufficientEncryptionPolicyExceptionSchema) },
          },
        },
        '487': {
          description: 'S3BucketDoesNotExistException',
          content: {
            'application/json': { schema: resolver(S3BucketDoesNotExistExceptionSchema) },
          },
        },
        '488': {
          description: 'KmsException',
          content: { 'application/json': { schema: resolver(KmsExceptionSchema) } },
        },
        '489': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '490': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '491': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': { schema: resolver(NotOrganizationMasterAccountExceptionSchema) },
          },
        },
        '492': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': { schema: resolver(NoManagementAccountSLRExistsExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutInsightSelectors',
        ),
      }),
    ),
    validator('json', PutInsightSelectorsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
