import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConfirmDeviceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'NotAuthorizedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotAuthorizedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidPasswordException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPasswordExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidLambdaResponseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidLambdaResponseExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'UsernameExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UsernameExistsExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidUserPoolConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidUserPoolConfigurationExceptionSchema),
            ),
          },
        },
      },
      '487': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'PasswordResetRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PasswordResetRequiredExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'UserNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UserNotFoundExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'UserNotConfirmedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UserNotConfirmedExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'ForbiddenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSCognitoIdentityProviderService.ConfirmDevice'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ConfirmDeviceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
