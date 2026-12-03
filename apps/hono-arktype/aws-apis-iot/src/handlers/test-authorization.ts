import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AuthInfoSchema, PolicyNameSchema } from '../components'

export const testAuthorizationHandler = new Hono().post(
  '/test-authorization',
  sValidator('query', type({ 'clientId?': 'string' })),
  sValidator(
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
  sValidator(
    'json',
    type({
      'principal?': type('string').describe(
        'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
      ),
      'cognitoIdentityPoolId?': type('string').describe('The Cognito identity pool ID.'),
      authInfos: type(type(AuthInfoSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
        ),
      'policyNamesToAdd?': type(PolicyNameSchema)
        .array()
        .describe(
          'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
        ),
      'policyNamesToSkip?': type(PolicyNameSchema)
        .array()
        .describe(
          'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
