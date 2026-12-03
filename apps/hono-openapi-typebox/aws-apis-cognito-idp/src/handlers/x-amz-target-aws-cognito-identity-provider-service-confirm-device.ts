import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  TooManyRequestsExceptionSchema,
  NotAuthorizedExceptionSchema,
  InternalErrorExceptionSchema,
  UserNotFoundExceptionSchema,
  InvalidLambdaResponseExceptionSchema,
  UsernameExistsExceptionSchema,
  InvalidPasswordExceptionSchema,
  InvalidUserPoolConfigurationExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  UserNotConfirmedExceptionSchema,
  ForbiddenExceptionSchema,
  ConfirmDeviceResponseSchema,
  ConfirmDeviceRequestSchema,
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

export const xAmzTargetAwsCognitoIdentityProviderServiceConfirmDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice',
  describeRoute({
    operationId: 'ConfirmDevice',
    description:
      "<p>Confirms tracking of the device. This API call is the call that begins device tracking.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ConfirmDeviceResponseSchema)) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'NotAuthorizedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NotAuthorizedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidPasswordException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidPasswordExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidLambdaResponseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidLambdaResponseExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'UsernameExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UsernameExistsExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidUserPoolConfigurationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidUserPoolConfigurationExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'PasswordResetRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PasswordResetRequiredExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'UserNotFoundException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UserNotFoundExceptionSchema)) },
        },
      },
      '490': {
        description: 'UserNotConfirmedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UserNotConfirmedExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'ForbiddenException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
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
        'x-amz-target': Type.Literal('AWSCognitoIdentityProviderService.ConfirmDevice'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ConfirmDeviceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
