import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ScopeSchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  tbValidator(
    'header',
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
  tbValidator(
    'json',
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
  (c) => { throw new Error('Not implemented') },
)
