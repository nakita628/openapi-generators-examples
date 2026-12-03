import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PutInsightSelectorsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'TrailNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrailNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidTrailNameException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidTrailNameExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CloudTrailARNInvalidException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CloudTrailARNInvalidExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidHomeRegionException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidHomeRegionExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidInsightSelectorsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidInsightSelectorsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InsufficientS3BucketPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientS3BucketPolicyExceptionSchema),
              ),
            },
          },
        },
        '486': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientEncryptionPolicyExceptionSchema),
              ),
            },
          },
        },
        '487': {
          description: 'S3BucketDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(S3BucketDoesNotExistExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'KmsException',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KmsExceptionSchema)) },
          },
        },
        '489': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NotOrganizationMasterAccountExceptionSchema),
              ),
            },
          },
        },
        '492': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoManagementAccountSLRExistsExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutInsightSelectors',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PutInsightSelectorsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
