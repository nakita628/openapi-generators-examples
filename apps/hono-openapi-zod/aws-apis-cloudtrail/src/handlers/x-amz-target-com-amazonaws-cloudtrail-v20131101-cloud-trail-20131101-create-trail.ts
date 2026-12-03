import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(CreateTrailResponseSchema) } },
        },
        '480': {
          description: 'MaximumNumberOfTrailsExceededException',
          content: {
            'application/json': { schema: resolver(MaximumNumberOfTrailsExceededExceptionSchema) },
          },
        },
        '481': {
          description: 'TrailAlreadyExistsException',
          content: { 'application/json': { schema: resolver(TrailAlreadyExistsExceptionSchema) } },
        },
        '482': {
          description: 'S3BucketDoesNotExistException',
          content: {
            'application/json': { schema: resolver(S3BucketDoesNotExistExceptionSchema) },
          },
        },
        '483': {
          description: 'InsufficientS3BucketPolicyException',
          content: {
            'application/json': { schema: resolver(InsufficientS3BucketPolicyExceptionSchema) },
          },
        },
        '484': {
          description: 'InsufficientSnsTopicPolicyException',
          content: {
            'application/json': { schema: resolver(InsufficientSnsTopicPolicyExceptionSchema) },
          },
        },
        '485': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': { schema: resolver(InsufficientEncryptionPolicyExceptionSchema) },
          },
        },
        '486': {
          description: 'InvalidS3BucketNameException',
          content: { 'application/json': { schema: resolver(InvalidS3BucketNameExceptionSchema) } },
        },
        '487': {
          description: 'InvalidS3PrefixException',
          content: { 'application/json': { schema: resolver(InvalidS3PrefixExceptionSchema) } },
        },
        '488': {
          description: 'InvalidSnsTopicNameException',
          content: { 'application/json': { schema: resolver(InvalidSnsTopicNameExceptionSchema) } },
        },
        '489': {
          description: 'InvalidKmsKeyIdException',
          content: { 'application/json': { schema: resolver(InvalidKmsKeyIdExceptionSchema) } },
        },
        '490': {
          description: 'InvalidTrailNameException',
          content: { 'application/json': { schema: resolver(InvalidTrailNameExceptionSchema) } },
        },
        '491': {
          description: 'TrailNotProvidedException',
          content: { 'application/json': { schema: resolver(TrailNotProvidedExceptionSchema) } },
        },
        '492': {
          description: 'TagsLimitExceededException',
          content: { 'application/json': { schema: resolver(TagsLimitExceededExceptionSchema) } },
        },
        '493': {
          description: 'InvalidParameterCombinationException',
          content: {
            'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
          },
        },
        '494': {
          description: 'KmsKeyNotFoundException',
          content: { 'application/json': { schema: resolver(KmsKeyNotFoundExceptionSchema) } },
        },
        '495': {
          description: 'KmsKeyDisabledException',
          content: { 'application/json': { schema: resolver(KmsKeyDisabledExceptionSchema) } },
        },
        '496': {
          description: 'KmsException',
          content: { 'application/json': { schema: resolver(KmsExceptionSchema) } },
        },
        '497': {
          description: 'InvalidCloudWatchLogsLogGroupArnException',
          content: {
            'application/json': {
              schema: resolver(InvalidCloudWatchLogsLogGroupArnExceptionSchema),
            },
          },
        },
        '498': {
          description: 'InvalidCloudWatchLogsRoleArnException',
          content: {
            'application/json': { schema: resolver(InvalidCloudWatchLogsRoleArnExceptionSchema) },
          },
        },
        '499': {
          description: 'CloudWatchLogsDeliveryUnavailableException',
          content: {
            'application/json': {
              schema: resolver(CloudWatchLogsDeliveryUnavailableExceptionSchema),
            },
          },
        },
        '500': {
          description: 'InvalidTagParameterException',
          content: { 'application/json': { schema: resolver(InvalidTagParameterExceptionSchema) } },
        },
        '501': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '502': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '503': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': { schema: resolver(CloudTrailAccessNotEnabledExceptionSchema) },
          },
        },
        '504': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(InsufficientDependencyServiceAccessPermissionExceptionSchema),
            },
          },
        },
        '505': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': { schema: resolver(NotOrganizationMasterAccountExceptionSchema) },
          },
        },
        '506': {
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': { schema: resolver(OrganizationsNotInUseExceptionSchema) },
          },
        },
        '507': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(OrganizationNotInAllFeaturesModeExceptionSchema),
            },
          },
        },
        '508': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': { schema: resolver(NoManagementAccountSLRExistsExceptionSchema) },
          },
        },
        '509': {
          description: 'CloudTrailInvalidClientTokenIdException',
          content: {
            'application/json': { schema: resolver(CloudTrailInvalidClientTokenIdExceptionSchema) },
          },
        },
        '510': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateTrail',
        ),
      }),
    ),
    validator('json', CreateTrailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
