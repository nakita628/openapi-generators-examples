import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(CreateTrailResponseSchema)) },
          },
        },
        '480': {
          description: 'MaximumNumberOfTrailsExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MaximumNumberOfTrailsExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TrailAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TrailAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'S3BucketDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(S3BucketDoesNotExistExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InsufficientS3BucketPolicyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InsufficientS3BucketPolicyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InsufficientSnsTopicPolicyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InsufficientSnsTopicPolicyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InsufficientEncryptionPolicyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidS3BucketNameException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidS3BucketNameExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidS3PrefixException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidS3PrefixExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidSnsTopicNameException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidSnsTopicNameExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidKmsKeyIdException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidKmsKeyIdExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidTrailNameException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTrailNameExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'TrailNotProvidedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TrailNotProvidedExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'TagsLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TagsLimitExceededExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'InvalidParameterCombinationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
        '494': {
          description: 'KmsKeyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(KmsKeyNotFoundExceptionSchema)),
            },
          },
        },
        '495': {
          description: 'KmsKeyDisabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(KmsKeyDisabledExceptionSchema)),
            },
          },
        },
        '496': {
          description: 'KmsException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(KmsExceptionSchema)) },
          },
        },
        '497': {
          description: 'InvalidCloudWatchLogsLogGroupArnException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidCloudWatchLogsLogGroupArnExceptionSchema)),
            },
          },
        },
        '498': {
          description: 'InvalidCloudWatchLogsRoleArnException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidCloudWatchLogsRoleArnExceptionSchema)),
            },
          },
        },
        '499': {
          description: 'CloudWatchLogsDeliveryUnavailableException',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CloudWatchLogsDeliveryUnavailableExceptionSchema),
              ),
            },
          },
        },
        '500': {
          description: 'InvalidTagParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTagParameterExceptionSchema)),
            },
          },
        },
        '501': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '502': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '503': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudTrailAccessNotEnabledExceptionSchema)),
            },
          },
        },
        '504': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(InsufficientDependencyServiceAccessPermissionExceptionSchema),
              ),
            },
          },
        },
        '505': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotOrganizationMasterAccountExceptionSchema)),
            },
          },
        },
        '506': {
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationsNotInUseExceptionSchema)),
            },
          },
        },
        '507': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationNotInAllFeaturesModeExceptionSchema)),
            },
          },
        },
        '508': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NoManagementAccountSLRExistsExceptionSchema)),
            },
          },
        },
        '509': {
          description: 'CloudTrailInvalidClientTokenIdException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudTrailInvalidClientTokenIdExceptionSchema)),
            },
          },
        },
        '510': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-target': Type.Literal(
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateTrail',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateTrailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
