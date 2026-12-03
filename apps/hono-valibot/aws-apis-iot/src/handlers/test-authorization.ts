import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AuthInfoSchema, PolicyNameSchema } from '../components'

export const testAuthorizationHandler = new Hono().post(
  '/test-authorization',
  sValidator('query', v.partial(v.object({ clientId: v.string() }))),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      principal: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
          ),
        ),
      ),
      cognitoIdentityPoolId: v.optional(
        v.pipe(v.string(), v.description('The Cognito identity pool ID.')),
      ),
      authInfos: v.pipe(
        v.pipe(v.array(AuthInfoSchema), v.minLength(1), v.maxLength(10)),
        v.description(
          'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
        ),
      ),
      policyNamesToAdd: v.optional(
        v.pipe(
          v.array(PolicyNameSchema),
          v.description(
            'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
          ),
        ),
      ),
      policyNamesToSkip: v.optional(
        v.pipe(
          v.array(PolicyNameSchema),
          v.description(
            'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
