import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      clientId: z
        .string()
        .meta({
          description:
            'The unique identifier string for each client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
        }),
      clientSecret: z
        .string()
        .meta({
          description:
            'A secret string generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
        }),
      grantType: z
        .string()
        .meta({
          description:
            '<p>Supports grant types for the authorization code, refresh token, and device code request. For device code requests, specify the following value:</p> <p> <code>urn:ietf:params:oauth:grant-type:<i>device_code</i> </code> </p> <p>For information about how to obtain the device code, see the <a>StartDeviceAuthorization</a> topic.</p>',
        }),
      deviceCode: z
        .string()
        .meta({
          description:
            'Used only when calling this API for the device code grant type. This short-term code is used to identify this authentication attempt. This should come from an in-memory reference to the result of the <a>StartDeviceAuthorization</a> API.',
        })
        .exactOptional(),
      code: z
        .string()
        .meta({
          description:
            'The authorization code received from the authorization service. This parameter is required to perform an authorization grant request to get access to a token.',
        })
        .exactOptional(),
      refreshToken: z
        .string()
        .meta({
          description:
            '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The token used to obtain an access token in the event that the access token is invalid or expired.</p>',
        })
        .exactOptional(),
      scope: z
        .array(ScopeSchema)
        .meta({
          description:
            'The list of scopes that is defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
        })
        .exactOptional(),
      redirectUri: z
        .string()
        .meta({
          description:
            'The location of the application that will receive the authorization code. Users authorize the service to send the request to this location.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
