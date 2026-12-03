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
  AliasExistsExceptionSchema,
  CodeMismatchExceptionSchema,
  ExpiredCodeExceptionSchema,
  ForbiddenExceptionSchema,
  ConfirmSignUpResponseSchema,
  ConfirmSignUpRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceConfirmSignUpHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp',
  describeRoute({
    operationId: 'ConfirmSignUp',
    description:
      "<p>Confirms registration of a new user.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConfirmSignUpResponseSchema)),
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
        description: 'UnexpectedLambdaException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnexpectedLambdaExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'UserLambdaValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UserLambdaValidationExceptionSchema)),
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
        description: 'TooManyFailedAttemptsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyFailedAttemptsExceptionSchema)),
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
        description: 'InvalidLambdaResponseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidLambdaResponseExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'AliasExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AliasExistsExceptionSchema)),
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
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
          },
        },
      },
      '494': {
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
        'x-amz-target': Schema.Literal('AWSCognitoIdentityProviderService.ConfirmSignUp'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ConfirmSignUpRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
