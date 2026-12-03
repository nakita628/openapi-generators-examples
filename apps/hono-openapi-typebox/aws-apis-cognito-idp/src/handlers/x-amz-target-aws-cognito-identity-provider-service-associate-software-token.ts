import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  InternalErrorExceptionSchema,
  SoftwareTokenMFANotFoundExceptionSchema,
  AssociateSoftwareTokenResponseSchema,
  AssociateSoftwareTokenRequestSchema,
  ConcurrentModificationExceptionSchema,
  ForbiddenExceptionSchema,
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

export const xAmzTargetAwsCognitoIdentityProviderServiceAssociateSoftwareTokenHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken',
    describeRoute({
      operationId: 'AssociateSoftwareToken',
      description:
        "<p>Begins setup of time-based one-time password (TOTP) multi-factor authentication (MFA) for a user, with a unique private key that Amazon Cognito generates and returns in the API response. You can authorize an <code>AssociateSoftwareToken</code> request with either the user's access token, or a session string from a challenge response that you received from Amazon Cognito.</p> <note> <p>Amazon Cognito disassociates an existing software token when you verify the new token in a <a href=\"https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_VerifySoftwareToken.html\"> VerifySoftwareToken</a> API request. If you don't verify the software token and your user pool doesn't require MFA, the user can then authenticate with user name and password credentials alone. If your user pool requires TOTP MFA, Amazon Cognito generates an <code>MFA_SETUP</code> or <code>SOFTWARE_TOKEN_SETUP</code> challenge each time your user signs. Complete setup with <code>AssociateSoftwareToken</code> and <code>VerifySoftwareToken</code>.</p> <p>After you set up software token MFA for your user, Amazon Cognito generates a <code>SOFTWARE_TOKEN_MFA</code> challenge when they authenticate. Respond to this challenge with your user's TOTP.</p> </note> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssociateSoftwareTokenResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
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
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InternalErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'SoftwareTokenMFANotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SoftwareTokenMFANotFoundExceptionSchema)),
            },
          },
        },
        '486': {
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
          'x-amz-target': Type.Literal('AWSCognitoIdentityProviderService.AssociateSoftwareToken'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AssociateSoftwareTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
