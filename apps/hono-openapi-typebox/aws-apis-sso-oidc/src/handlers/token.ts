import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateTokenResponseSchema,
  ScopeSchema,
  InvalidRequestExceptionSchema,
  InvalidClientExceptionSchema,
  InvalidGrantExceptionSchema,
  UnauthorizedClientExceptionSchema,
  UnsupportedGrantTypeExceptionSchema,
  InvalidScopeExceptionSchema,
  AuthorizationPendingExceptionSchema,
  SlowDownExceptionSchema,
  AccessDeniedExceptionSchema,
  ExpiredTokenExceptionSchema,
  InternalServerExceptionSchema,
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

export const tokenHandler = new Hono().post(
  '/token',
  describeRoute({
    operationId: 'CreateToken',
    description:
      'Creates and returns an access token for the authorized client. The access token issued will be used to fetch short-term credentials for the assigned roles in the AWS account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CreateTokenResponseSchema)) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidClientException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidClientExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidGrantException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidGrantExceptionSchema)) },
        },
      },
      '483': {
        description: 'UnauthorizedClientException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'UnsupportedGrantTypeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedGrantTypeExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidScopeException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidScopeExceptionSchema)) },
        },
      },
      '486': {
        description: 'AuthorizationPendingException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AuthorizationPendingExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'SlowDownException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SlowDownExceptionSchema)) },
        },
      },
      '488': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '489': {
        description: 'ExpiredTokenException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ExpiredTokenExceptionSchema)) },
        },
      },
      '490': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        clientId: Type.String({
          description:
            'The unique identifier string for each client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
        }),
        clientSecret: Type.String({
          description:
            'A secret string generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
        }),
        grantType: Type.String({
          description:
            '<p>Supports grant types for the authorization code, refresh token, and device code request. For device code requests, specify the following value:</p> <p> <code>urn:ietf:params:oauth:grant-type:<i>device_code</i> </code> </p> <p>For information about how to obtain the device code, see the <a>StartDeviceAuthorization</a> topic.</p>',
        }),
        deviceCode: Type.Optional(
          Type.String({
            description:
              'Used only when calling this API for the device code grant type. This short-term code is used to identify this authentication attempt. This should come from an in-memory reference to the result of the <a>StartDeviceAuthorization</a> API.',
          }),
        ),
        code: Type.Optional(
          Type.String({
            description:
              'The authorization code received from the authorization service. This parameter is required to perform an authorization grant request to get access to a token.',
          }),
        ),
        refreshToken: Type.Optional(
          Type.String({
            description:
              '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The token used to obtain an access token in the event that the access token is invalid or expired.</p>',
          }),
        ),
        scope: Type.Optional(
          Type.Array(ScopeSchema, {
            description:
              'The list of scopes that is defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
          }),
        ),
        redirectUri: Type.Optional(
          Type.String({
            description:
              'The location of the application that will receive the authorization code. Users authorize the service to send the request to this location.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
