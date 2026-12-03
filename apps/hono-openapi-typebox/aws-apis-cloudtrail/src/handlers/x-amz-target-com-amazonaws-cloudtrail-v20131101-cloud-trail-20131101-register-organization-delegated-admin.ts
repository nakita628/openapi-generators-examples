import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ConflictExceptionSchema,
  InvalidParameterExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
  AccountNotFoundExceptionSchema,
  NotOrganizationManagementAccountExceptionSchema,
  RegisterOrganizationDelegatedAdminResponseSchema,
  RegisterOrganizationDelegatedAdminRequestSchema,
  AccountRegisteredExceptionSchema,
  CannotDelegateManagementAccountExceptionSchema,
  DelegatedAdminAccountLimitExceededExceptionSchema,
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

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RegisterOrganizationDelegatedAdminHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RegisterOrganizationDelegatedAdmin',
    describeRoute({
      operationId: 'RegisterOrganizationDelegatedAdmin',
      description:
        'Registers an organization’s member account as the CloudTrail delegated administrator.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(RegisterOrganizationDelegatedAdminResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'AccountRegisteredException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountRegisteredExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccountNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(InsufficientDependencyServiceAccessPermissionExceptionSchema),
              ),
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
          description: 'CannotDelegateManagementAccountException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CannotDelegateManagementAccountExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudTrailAccessNotEnabledExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '487': {
          description: 'DelegatedAdminAccountLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DelegatedAdminAccountLimitExceededExceptionSchema),
              ),
            },
          },
        },
        '488': {
          description: 'NotOrganizationManagementAccountException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotOrganizationManagementAccountExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationNotInAllFeaturesModeExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationsNotInUseExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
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
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RegisterOrganizationDelegatedAdmin',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RegisterOrganizationDelegatedAdminRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
