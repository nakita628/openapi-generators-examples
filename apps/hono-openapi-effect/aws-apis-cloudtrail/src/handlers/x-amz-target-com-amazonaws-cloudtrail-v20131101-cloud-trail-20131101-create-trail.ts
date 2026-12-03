import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TagsLimitExceededExceptionSchema,
  InvalidTrailNameExceptionSchema,
  InvalidTagParameterExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  ConflictExceptionSchema,
  InsufficientEncryptionPolicyExceptionSchema,
  InvalidKmsKeyIdExceptionSchema,
  KmsKeyNotFoundExceptionSchema,
  KmsExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
  CreateTrailResponseSchema,
  CreateTrailRequestSchema,
  MaximumNumberOfTrailsExceededExceptionSchema,
  TrailAlreadyExistsExceptionSchema,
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
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateTrailHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateTrail',
    describeRoute({
      operationId: 'CreateTrail',
      description:
        'Creates a trail that specifies the settings for delivery of log data to an Amazon S3 bucket. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateTrailResponseSchema)),
            },
          },
        },
        '480': {
          description: 'MaximumNumberOfTrailsExceededException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MaximumNumberOfTrailsExceededExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'TrailAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrailAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'S3BucketDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(S3BucketDoesNotExistExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InsufficientS3BucketPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientS3BucketPolicyExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'InsufficientSnsTopicPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientSnsTopicPolicyExceptionSchema),
              ),
            },
          },
        },
        '485': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientEncryptionPolicyExceptionSchema),
              ),
            },
          },
        },
        '486': {
          description: 'InvalidS3BucketNameException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidS3BucketNameExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidS3PrefixException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidS3PrefixExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidSnsTopicNameException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSnsTopicNameExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidKmsKeyIdException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidKmsKeyIdExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidTrailNameException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidTrailNameExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'TrailNotProvidedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrailNotProvidedExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'TagsLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TagsLimitExceededExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'InvalidParameterCombinationException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema),
              ),
            },
          },
        },
        '494': {
          description: 'KmsKeyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KmsKeyNotFoundExceptionSchema)),
            },
          },
        },
        '495': {
          description: 'KmsKeyDisabledException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KmsKeyDisabledExceptionSchema)),
            },
          },
        },
        '496': {
          description: 'KmsException',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KmsExceptionSchema)) },
          },
        },
        '497': {
          description: 'InvalidCloudWatchLogsLogGroupArnException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidCloudWatchLogsLogGroupArnExceptionSchema),
              ),
            },
          },
        },
        '498': {
          description: 'InvalidCloudWatchLogsRoleArnException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidCloudWatchLogsRoleArnExceptionSchema),
              ),
            },
          },
        },
        '499': {
          description: 'CloudWatchLogsDeliveryUnavailableException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CloudWatchLogsDeliveryUnavailableExceptionSchema),
              ),
            },
          },
        },
        '500': {
          description: 'InvalidTagParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidTagParameterExceptionSchema)),
            },
          },
        },
        '501': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '502': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '503': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CloudTrailAccessNotEnabledExceptionSchema),
              ),
            },
          },
        },
        '504': {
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
        '505': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NotOrganizationMasterAccountExceptionSchema),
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
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OrganizationNotInAllFeaturesModeExceptionSchema),
              ),
            },
          },
        },
        '508': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoManagementAccountSLRExistsExceptionSchema),
              ),
            },
          },
        },
        '509': {
          description: 'CloudTrailInvalidClientTokenIdException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CloudTrailInvalidClientTokenIdExceptionSchema),
              ),
            },
          },
        },
        '510': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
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
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateTrail',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateTrailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
