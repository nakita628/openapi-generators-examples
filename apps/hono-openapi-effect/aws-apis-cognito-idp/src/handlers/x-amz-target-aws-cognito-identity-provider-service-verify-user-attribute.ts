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
  LimitExceededExceptionSchema,
  AliasExistsExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  UserNotConfirmedExceptionSchema,
  CodeMismatchExceptionSchema,
  ExpiredCodeExceptionSchema,
  ForbiddenExceptionSchema,
  VerifyUserAttributeResponseSchema,
  VerifyUserAttributeRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceVerifyUserAttributeHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute',
    describeRoute({
      operationId: 'VerifyUserAttribute',
      description:
        '<p>Verifies the specified user attributes in the user pool.</p> <p> If your user pool requires verification before Amazon Cognito updates the attribute value, VerifyUserAttribute updates the affected attribute to its pending value. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UserAttributeUpdateSettingsType.html"> UserAttributeUpdateSettingsType</a>. </p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VerifyUserAttributeResponseSchema)),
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
          description: 'CodeMismatchException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CodeMismatchExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ExpiredCodeException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExpiredCodeExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'NotAuthorizedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotAuthorizedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'PasswordResetRequiredException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PasswordResetRequiredExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'UserNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserNotFoundExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'UserNotConfirmedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserNotConfirmedExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'InternalErrorException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'AliasExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AliasExistsExceptionSchema)),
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
          'x-amz-target': Schema.Literal('AWSCognitoIdentityProviderService.VerifyUserAttribute'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VerifyUserAttributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
