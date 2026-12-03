import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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

export const tokenHandler = new Hono().post(
  '/token',
  describeRoute({
    operationId: 'CreateToken',
    description:
      'Creates and returns an access token for the authorized client. The access token issued will be used to fetch short-term credentials for the assigned roles in the AWS account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateTokenResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InvalidClientException',
        content: { 'application/json': { schema: resolver(InvalidClientExceptionSchema) } },
      },
      '482': {
        description: 'InvalidGrantException',
        content: { 'application/json': { schema: resolver(InvalidGrantExceptionSchema) } },
      },
      '483': {
        description: 'UnauthorizedClientException',
        content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
      },
      '484': {
        description: 'UnsupportedGrantTypeException',
        content: { 'application/json': { schema: resolver(UnsupportedGrantTypeExceptionSchema) } },
      },
      '485': {
        description: 'InvalidScopeException',
        content: { 'application/json': { schema: resolver(InvalidScopeExceptionSchema) } },
      },
      '486': {
        description: 'AuthorizationPendingException',
        content: { 'application/json': { schema: resolver(AuthorizationPendingExceptionSchema) } },
      },
      '487': {
        description: 'SlowDownException',
        content: { 'application/json': { schema: resolver(SlowDownExceptionSchema) } },
      },
      '488': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '489': {
        description: 'ExpiredTokenException',
        content: { 'application/json': { schema: resolver(ExpiredTokenExceptionSchema) } },
      },
      '490': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      clientId: type('string').describe(
        'The unique identifier string for each client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
      ),
      clientSecret: type('string').describe(
        'A secret string generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
      ),
      grantType: type('string').describe(
        '<p>Supports grant types for the authorization code, refresh token, and device code request. For device code requests, specify the following value:</p> <p> <code>urn:ietf:params:oauth:grant-type:<i>device_code</i> </code> </p> <p>For information about how to obtain the device code, see the <a>StartDeviceAuthorization</a> topic.</p>',
      ),
      'deviceCode?': type('string').describe(
        'Used only when calling this API for the device code grant type. This short-term code is used to identify this authentication attempt. This should come from an in-memory reference to the result of the <a>StartDeviceAuthorization</a> API.',
      ),
      'code?': type('string').describe(
        'The authorization code received from the authorization service. This parameter is required to perform an authorization grant request to get access to a token.',
      ),
      'refreshToken?': type('string').describe(
        '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The token used to obtain an access token in the event that the access token is invalid or expired.</p>',
      ),
      'scope?': type(ScopeSchema)
        .array()
        .describe(
          'The list of scopes that is defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
        ),
      'redirectUri?': type('string').describe(
        'The location of the application that will receive the authorization code. Users authorize the service to send the request to this location.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
