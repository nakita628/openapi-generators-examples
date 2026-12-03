import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AuthInfoSchema, PolicyNameSchema } from '../components'

export const testAuthorizationHandler = new Hono().post(
  '/test-authorization',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.optionalKey(Schema.String) })),
  ),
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
        principal: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
          }),
        ),
        cognitoIdentityPoolId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The Cognito identity pool ID.' }),
        ),
        authInfos: Schema.Array(AuthInfoSchema)
          .check(Schema.isMinLength(1), Schema.isMaxLength(10))
          .annotate({
            description:
              'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
          }),
        policyNamesToAdd: Schema.optionalKey(
          Schema.Array(PolicyNameSchema).annotate({
            description:
              'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
          }),
        ),
        policyNamesToSkip: Schema.optionalKey(
          Schema.Array(PolicyNameSchema).annotate({
            description:
              'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
