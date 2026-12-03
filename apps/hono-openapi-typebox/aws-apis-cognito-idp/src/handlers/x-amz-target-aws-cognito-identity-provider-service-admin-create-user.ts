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
  UnexpectedLambdaExceptionSchema,
  UserLambdaValidationExceptionSchema,
  InvalidLambdaResponseExceptionSchema,
  AdminCreateUserResponseSchema,
  AdminCreateUserRequestSchema,
  UsernameExistsExceptionSchema,
  InvalidPasswordExceptionSchema,
  CodeDeliveryFailureExceptionSchema,
  PreconditionNotMetExceptionSchema,
  InvalidSmsRoleAccessPolicyExceptionSchema,
  InvalidSmsRoleTrustRelationshipExceptionSchema,
  UnsupportedUserStateExceptionSchema,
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

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser',
  describeRoute({
    operationId: 'AdminCreateUser',
    description:
      '<p>Creates a new user in the specified user pool.</p> <p>If <code>MessageAction</code> isn\'t set, the default is to send a welcome message via email or phone (SMS).</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>This message is based on a template that you configured in your call to create or update a user pool. This template includes your custom sign-up instructions and placeholders for user name and temporary password.</p> <p>Alternatively, you can call <code>AdminCreateUser</code> with <code>SUPPRESS</code> for the <code>MessageAction</code> parameter, and Amazon Cognito won\'t send any email. </p> <p>In either case, the user will be in the <code>FORCE_CHANGE_PASSWORD</code> state until they sign in and change their password.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AdminCreateUserResponseSchema)),
          },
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
        description: 'UserNotFoundException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UserNotFoundExceptionSchema)) },
        },
      },
      '483': {
        description: 'UsernameExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UsernameExistsExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidPasswordException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidPasswordExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'CodeDeliveryFailureException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CodeDeliveryFailureExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'UnexpectedLambdaException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnexpectedLambdaExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'UserLambdaValidationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UserLambdaValidationExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidLambdaResponseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidLambdaResponseExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'PreconditionNotMetException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PreconditionNotMetExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidSmsRoleAccessPolicyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidSmsRoleAccessPolicyExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'InvalidSmsRoleTrustRelationshipException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidSmsRoleTrustRelationshipExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'NotAuthorizedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NotAuthorizedExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'UnsupportedUserStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedUserStateExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)),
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
        'x-amz-target': Type.Literal('AWSCognitoIdentityProviderService.AdminCreateUser'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(AdminCreateUserRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
