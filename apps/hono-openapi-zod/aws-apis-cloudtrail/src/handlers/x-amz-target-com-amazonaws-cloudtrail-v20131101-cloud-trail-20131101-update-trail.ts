import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(UpdateTrailResponseSchema) } },
        },
        '480': {
          description: 'S3BucketDoesNotExistException',
          content: {
            'application/json': { schema: resolver(S3BucketDoesNotExistExceptionSchema) },
          },
        },
        '481': {
          description: 'InsufficientS3BucketPolicyException',
          content: {
            'application/json': { schema: resolver(InsufficientS3BucketPolicyExceptionSchema) },
          },
        },
        '482': {
          description: 'InsufficientSnsTopicPolicyException',
          content: {
            'application/json': { schema: resolver(InsufficientSnsTopicPolicyExceptionSchema) },
          },
        },
        '483': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': { schema: resolver(InsufficientEncryptionPolicyExceptionSchema) },
          },
        },
        '484': {
          description: 'TrailNotFoundException',
          content: { 'application/json': { schema: resolver(TrailNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'InvalidS3BucketNameException',
          content: { 'application/json': { schema: resolver(InvalidS3BucketNameExceptionSchema) } },
        },
        '486': {
          description: 'InvalidS3PrefixException',
          content: { 'application/json': { schema: resolver(InvalidS3PrefixExceptionSchema) } },
        },
        '487': {
          description: 'InvalidSnsTopicNameException',
          content: { 'application/json': { schema: resolver(InvalidSnsTopicNameExceptionSchema) } },
        },
        '488': {
          description: 'InvalidKmsKeyIdException',
          content: { 'application/json': { schema: resolver(InvalidKmsKeyIdExceptionSchema) } },
        },
        '489': {
          description: 'InvalidTrailNameException',
          content: { 'application/json': { schema: resolver(InvalidTrailNameExceptionSchema) } },
        },
        '490': {
          description: 'TrailNotProvidedException',
          content: { 'application/json': { schema: resolver(TrailNotProvidedExceptionSchema) } },
        },
        '491': {
          description: 'InvalidEventSelectorsException',
          content: {
            'application/json': { schema: resolver(InvalidEventSelectorsExceptionSchema) },
          },
        },
        '492': {
          description: 'CloudTrailARNInvalidException',
          content: {
            'application/json': { schema: resolver(CloudTrailARNInvalidExceptionSchema) },
          },
        },
        '493': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '494': {
          description: 'InvalidParameterCombinationException',
          content: {
            'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
          },
        },
        '495': {
          description: 'InvalidHomeRegionException',
          content: { 'application/json': { schema: resolver(InvalidHomeRegionExceptionSchema) } },
        },
        '496': {
          description: 'KmsKeyNotFoundException',
          content: { 'application/json': { schema: resolver(KmsKeyNotFoundExceptionSchema) } },
        },
        '497': {
          description: 'KmsKeyDisabledException',
          content: { 'application/json': { schema: resolver(KmsKeyDisabledExceptionSchema) } },
        },
        '498': {
          description: 'KmsException',
          content: { 'application/json': { schema: resolver(KmsExceptionSchema) } },
        },
        '499': {
          description: 'InvalidCloudWatchLogsLogGroupArnException',
          content: {
            'application/json': {
              schema: resolver(InvalidCloudWatchLogsLogGroupArnExceptionSchema),
            },
          },
        },
        '500': {
          description: 'InvalidCloudWatchLogsRoleArnException',
          content: {
            'application/json': { schema: resolver(InvalidCloudWatchLogsRoleArnExceptionSchema) },
          },
        },
        '501': {
          description: 'CloudWatchLogsDeliveryUnavailableException',
          content: {
            'application/json': {
              schema: resolver(CloudWatchLogsDeliveryUnavailableExceptionSchema),
            },
          },
        },
        '502': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '503': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '504': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': { schema: resolver(CloudTrailAccessNotEnabledExceptionSchema) },
          },
        },
        '505': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(InsufficientDependencyServiceAccessPermissionExceptionSchema),
            },
          },
        },
        '506': {
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': { schema: resolver(OrganizationsNotInUseExceptionSchema) },
          },
        },
        '507': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': { schema: resolver(NotOrganizationMasterAccountExceptionSchema) },
          },
        },
        '508': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(OrganizationNotInAllFeaturesModeExceptionSchema),
            },
          },
        },
        '509': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': { schema: resolver(NoManagementAccountSLRExistsExceptionSchema) },
          },
        },
        '510': {
          description: 'CloudTrailInvalidClientTokenIdException',
          content: {
            'application/json': { schema: resolver(CloudTrailInvalidClientTokenIdExceptionSchema) },
          },
        },
        '511': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateTrail',
        ),
      }),
    ),
    validator('json', UpdateTrailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
