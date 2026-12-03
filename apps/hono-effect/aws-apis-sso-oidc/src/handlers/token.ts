import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ScopeSchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  sValidator(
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
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        clientId: Schema.String.annotate({
          description:
            'The unique identifier string for each client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
        }),
        clientSecret: Schema.String.annotate({
          description:
            'A secret string generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
        }),
        grantType: Schema.String.annotate({
          description:
            '<p>Supports grant types for the authorization code, refresh token, and device code request. For device code requests, specify the following value:</p> <p> <code>urn:ietf:params:oauth:grant-type:<i>device_code</i> </code> </p> <p>For information about how to obtain the device code, see the <a>StartDeviceAuthorization</a> topic.</p>',
        }),
        deviceCode: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Used only when calling this API for the device code grant type. This short-term code is used to identify this authentication attempt. This should come from an in-memory reference to the result of the <a>StartDeviceAuthorization</a> API.',
          }),
        ),
        code: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The authorization code received from the authorization service. This parameter is required to perform an authorization grant request to get access to a token.',
          }),
        ),
        refreshToken: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The token used to obtain an access token in the event that the access token is invalid or expired.</p>',
          }),
        ),
        scope: Schema.optionalKey(
          Schema.Array(ScopeSchema).annotate({
            description:
              'The list of scopes that is defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
          }),
        ),
        redirectUri: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The location of the application that will receive the authorization code. Users authorize the service to send the request to this location.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
