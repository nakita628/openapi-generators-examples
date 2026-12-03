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
  ConflictExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidEventSelectorsExceptionSchema,
  InsufficientEncryptionPolicyExceptionSchema,
  InvalidKmsKeyIdExceptionSchema,
  KmsKeyNotFoundExceptionSchema,
  KmsExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
  S3BucketDoesNotExistExceptionSchema,
  InsufficientS3BucketPolicyExceptionSchema,
  InsufficientSnsTopicPolicyExceptionSchema,
  InvalidS3BucketNameExceptionSchema,
  InvalidS3PrefixExceptionSchema,
  InvalidSnsTopicNameExceptionSchema,
  TrailNotProvidedExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  KmsKeyDisabledExceptionSchema,
  InvalidCloudWatchLogsLogGroupArnExceptionSchema,
  InvalidCloudWatchLogsRoleArnExceptionSchema,
  CloudWatchLogsDeliveryUnavailableExceptionSchema,
  CloudTrailInvalidClientTokenIdExceptionSchema,
  TrailNotFoundExceptionSchema,
  InvalidHomeRegionExceptionSchema,
  UpdateTrailResponseSchema,
  UpdateTrailRequestSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateTrailHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateTrail',
    describeRoute({
      operationId: 'UpdateTrail',
      description:
        'Updates trail settings that control what events you are logging, and how to handle log files. Changes to a trail do not require stopping the CloudTrail service. Use this action to designate an existing bucket for log delivery. If the existing bucket has previously been a target for CloudTrail log files, an IAM policy exists for the bucket. <code>UpdateTrail</code> must be called from the region in which the trail was created; otherwise, an <code>InvalidHomeRegionException</code> is thrown.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateTrailResponseSchema)),
            },
          },
        },
        '480': {
          description: 'S3BucketDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(S3BucketDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InsufficientS3BucketPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientS3BucketPolicyExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'InsufficientSnsTopicPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientSnsTopicPolicyExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientEncryptionPolicyExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'TrailNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrailNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidS3BucketNameException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidS3BucketNameExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidS3PrefixException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidS3PrefixExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidSnsTopicNameException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSnsTopicNameExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidKmsKeyIdException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidKmsKeyIdExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidTrailNameException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidTrailNameExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'TrailNotProvidedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrailNotProvidedExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'InvalidEventSelectorsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidEventSelectorsExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'CloudTrailARNInvalidException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CloudTrailARNInvalidExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
            },
          },
        },
        '494': {
          description: 'InvalidParameterCombinationException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema),
              ),
            },
          },
        },
        '495': {
          description: 'InvalidHomeRegionException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidHomeRegionExceptionSchema)),
            },
          },
        },
        '496': {
          description: 'KmsKeyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KmsKeyNotFoundExceptionSchema)),
            },
          },
        },
        '497': {
          description: 'KmsKeyDisabledException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KmsKeyDisabledExceptionSchema)),
            },
          },
        },
        '498': {
          description: 'KmsException',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KmsExceptionSchema)) },
          },
        },
        '499': {
          description: 'InvalidCloudWatchLogsLogGroupArnException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidCloudWatchLogsLogGroupArnExceptionSchema),
              ),
            },
          },
        },
        '500': {
          description: 'InvalidCloudWatchLogsRoleArnException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidCloudWatchLogsRoleArnExceptionSchema),
              ),
            },
          },
        },
        '501': {
          description: 'CloudWatchLogsDeliveryUnavailableException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CloudWatchLogsDeliveryUnavailableExceptionSchema),
              ),
            },
          },
        },
        '502': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '503': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '504': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CloudTrailAccessNotEnabledExceptionSchema),
              ),
            },
          },
        },
        '505': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  InsufficientDependencyServiceAccessPermissionExceptionSchema,
                ),
              ),
            },
          },
        },
        '506': {
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationsNotInUseExceptionSchema)),
            },
          },
        },
        '507': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NotOrganizationMasterAccountExceptionSchema),
              ),
            },
          },
        },
        '508': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OrganizationNotInAllFeaturesModeExceptionSchema),
              ),
            },
          },
        },
        '509': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoManagementAccountSLRExistsExceptionSchema),
              ),
            },
          },
        },
        '510': {
          description: 'CloudTrailInvalidClientTokenIdException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CloudTrailInvalidClientTokenIdExceptionSchema),
              ),
            },
          },
        },
        '511': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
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
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateTrail',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateTrailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
