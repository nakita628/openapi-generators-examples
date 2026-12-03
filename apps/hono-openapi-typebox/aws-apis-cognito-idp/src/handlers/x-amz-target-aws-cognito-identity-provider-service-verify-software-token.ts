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
  InvalidUserPoolConfigurationExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  UserNotConfirmedExceptionSchema,
  CodeMismatchExceptionSchema,
  SoftwareTokenMFANotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  VerifySoftwareTokenResponseSchema,
  VerifySoftwareTokenRequestSchema,
  EnableSoftwareTokenMFAExceptionSchema,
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

export const xAmzTargetAwsCognitoIdentityProviderServiceVerifySoftwareTokenHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken',
    describeRoute({
      operationId: 'VerifySoftwareToken',
      description:
        "<p>Use this API to register a user's entered time-based one-time password (TOTP) code and mark the user's software token MFA status as \"verified\" if successful. The request takes an access token or a session string, but not both.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VerifySoftwareTokenResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidUserPoolConfigurationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidUserPoolConfigurationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotAuthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotAuthorizedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'PasswordResetRequiredException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PasswordResetRequiredExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UserNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UserNotConfirmedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserNotConfirmedExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InternalErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'EnableSoftwareTokenMFAException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnableSoftwareTokenMFAExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'NotAuthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotAuthorizedExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'SoftwareTokenMFANotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SoftwareTokenMFANotFoundExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'CodeMismatchException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CodeMismatchExceptionSchema)),
            },
          },
        },
        '493': {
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
          'x-amz-target': Type.Literal('AWSCognitoIdentityProviderService.VerifySoftwareToken'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VerifySoftwareTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
