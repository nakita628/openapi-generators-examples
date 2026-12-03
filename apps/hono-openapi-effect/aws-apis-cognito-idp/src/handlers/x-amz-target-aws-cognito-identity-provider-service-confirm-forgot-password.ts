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
  UnexpectedLambdaExceptionSchema,
  UserLambdaValidationExceptionSchema,
  TooManyFailedAttemptsExceptionSchema,
  InvalidLambdaResponseExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidPasswordExceptionSchema,
  UserNotConfirmedExceptionSchema,
  CodeMismatchExceptionSchema,
  ExpiredCodeExceptionSchema,
  ForbiddenExceptionSchema,
  ConfirmForgotPasswordResponseSchema,
  ConfirmForgotPasswordRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceConfirmForgotPasswordHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword',
    describeRoute({
      operationId: 'ConfirmForgotPassword',
      description:
        "<p>Allows a user to enter a confirmation code to reset a forgotten password.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConfirmForgotPasswordResponseSchema)),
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
          description: 'UnexpectedLambdaException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnexpectedLambdaExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UserLambdaValidationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserLambdaValidationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidPasswordException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidPasswordExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'NotAuthorizedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotAuthorizedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'CodeMismatchException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CodeMismatchExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ExpiredCodeException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExpiredCodeExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'TooManyFailedAttemptsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyFailedAttemptsExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidLambdaResponseException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidLambdaResponseExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'UserNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserNotFoundExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'UserNotConfirmedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserNotConfirmedExceptionSchema)),
            },
          },
        },
        '494': {
          description: 'InternalErrorException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
        '495': {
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
          'x-amz-target': Schema.Literal('AWSCognitoIdentityProviderService.ConfirmForgotPassword'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConfirmForgotPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
