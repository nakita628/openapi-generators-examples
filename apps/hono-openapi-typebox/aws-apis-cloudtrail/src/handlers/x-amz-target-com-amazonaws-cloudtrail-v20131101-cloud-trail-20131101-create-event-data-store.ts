import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidTagParameterExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  ConflictExceptionSchema,
  InvalidParameterExceptionSchema,
  CreateEventDataStoreResponseSchema,
  CreateEventDataStoreRequestSchema,
  EventDataStoreAlreadyExistsExceptionSchema,
  EventDataStoreMaxLimitExceededExceptionSchema,
  InvalidEventSelectorsExceptionSchema,
  InsufficientEncryptionPolicyExceptionSchema,
  InvalidKmsKeyIdExceptionSchema,
  KmsKeyNotFoundExceptionSchema,
  KmsExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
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

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateEventDataStoreHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateEventDataStore',
    describeRoute({
      operationId: 'CreateEventDataStore',
      description: 'Creates a new event data store.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateEventDataStoreResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EventDataStoreAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventDataStoreAlreadyExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EventDataStoreMaxLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventDataStoreMaxLimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidEventSelectorsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidEventSelectorsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidTagParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTagParameterExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '488': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InsufficientEncryptionPolicyExceptionSchema)),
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
          description: 'KmsKeyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(KmsKeyNotFoundExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'KmsException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(KmsExceptionSchema)) },
          },
        },
        '492': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudTrailAccessNotEnabledExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(InsufficientDependencyServiceAccessPermissionExceptionSchema),
              ),
            },
          },
        },
        '494': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotOrganizationMasterAccountExceptionSchema)),
            },
          },
        },
        '495': {
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationsNotInUseExceptionSchema)),
            },
          },
        },
        '496': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationNotInAllFeaturesModeExceptionSchema)),
            },
          },
        },
        '497': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NoManagementAccountSLRExistsExceptionSchema)),
            },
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
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateEventDataStore',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateEventDataStoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
