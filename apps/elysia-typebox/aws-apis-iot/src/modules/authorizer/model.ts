import { t, type UnwrapSchema } from 'elysia'
import {
  HttpHeadersSchema,
  HttpQueryStringSchema,
  KeyValueSchema,
  MqttClientIdSchema,
  MqttPasswordSchema,
  MqttUsernameSchema,
  ServerNameSchema,
  TagSchema,
} from '../../components/schemas'

export const AuthorizerModel = {
  DescribeAuthorizerParams: t.Object({
    authorizerName: t.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAuthorizerParams: t.Object({
    authorizerName: t.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAuthorizerBody: t.Object({
    authorizerFunctionArn: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        maxLength: 2048,
        description: "The ARN of the authorizer's Lambda function.",
      }),
    ),
    tokenKeyName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The key used to extract the token from the HTTP headers. ',
      }),
    ),
    tokenSigningPublicKeys: t.Optional(
      t.Record(t.String(), KeyValueSchema, {
        description: 'The public keys used to verify the token signature.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['ACTIVE', 'INACTIVE'], {
        description: 'The status of the update authorizer request.',
        default: undefined,
      }),
    ),
    enableCachingForHttp: t.Optional(
      t.Boolean({
        description:
          'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
      }),
    ),
  }),
  CreateAuthorizerParams: t.Object({
    authorizerName: t.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
  }),
  CreateAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAuthorizerBody: t.Object({
    authorizerFunctionArn: t.String({
      pattern: '[\\s\\S]*',
      maxLength: 2048,
      description: "The ARN of the authorizer's Lambda function.",
    }),
    tokenKeyName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the token key used to extract the token from the HTTP headers.',
      }),
    ),
    tokenSigningPublicKeys: t.Optional(
      t.Record(t.String(), KeyValueSchema, {
        description:
          'The public keys used to verify the digital signature returned by your custom authentication service.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['ACTIVE', 'INACTIVE'], {
        description: 'The status of the create authorizer request.',
        default: undefined,
      }),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        description:
          '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
      }),
    ),
    signingDisabled: t.Optional(
      t.Boolean({
        description:
          'Specifies whether IoT validates the token signature in an authorization request.',
      }),
    ),
    enableCachingForHttp: t.Optional(
      t.Boolean({
        description:
          '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
      }),
    ),
  }),
  DeleteAuthorizerParams: t.Object({
    authorizerName: t.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TestInvokeAuthorizerParams: t.Object({
    authorizerName: t.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
  }),
  TestInvokeAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TestInvokeAuthorizerBody: t.Object({
    token: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 1,
        maxLength: 6144,
        description: 'The token returned by your custom authentication service.',
      }),
    ),
    tokenSignature: t.Optional(
      t.String({
        pattern: '[A-Za-z0-9+/]+={0,2}',
        minLength: 1,
        maxLength: 2560,
        description:
          "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
      }),
    ),
    httpContext: t.Optional(
      t.Object(
        {
          headers: t.Optional(t.Intersect([HttpHeadersSchema, t.Unknown()])),
          queryString: t.Optional(t.Intersect([HttpQueryStringSchema, t.Unknown()])),
        },
        { description: 'Specifies the HTTP context to use for the test authorizer request.' },
      ),
    ),
    mqttContext: t.Optional(
      t.Object(
        {
          username: t.Optional(t.Intersect([MqttUsernameSchema, t.Unknown()])),
          password: t.Optional(t.Intersect([MqttPasswordSchema, t.Unknown()])),
          clientId: t.Optional(t.Intersect([MqttClientIdSchema, t.Unknown()])),
        },
        { description: 'Specifies the MQTT context to use for the test authorizer request' },
      ),
    ),
    tlsContext: t.Optional(
      t.Object(
        { serverName: t.Optional(t.Intersect([ServerNameSchema, t.Unknown()])) },
        { description: 'Specifies the TLS context to use for the test authorizer request.' },
      ),
    ),
  }),
} as const

export type AuthorizerModel = {
  [k in keyof typeof AuthorizerModel]: UnwrapSchema<(typeof AuthorizerModel)[k]>
}
