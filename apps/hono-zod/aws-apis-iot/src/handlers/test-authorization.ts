import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AuthInfoSchema, PolicyNameSchema } from '../components'

export const testAuthorizationHandler = new Hono().post(
  '/test-authorization',
  sValidator('query', z.object({ clientId: z.string().exactOptional() })),
  sValidator(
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
  sValidator(
    'json',
    z.object({
      principal: z
        .string()
        .meta({
          description:
            'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
        })
        .exactOptional(),
      cognitoIdentityPoolId: z
        .string()
        .meta({ description: 'The Cognito identity pool ID.' })
        .exactOptional(),
      authInfos: z
        .array(AuthInfoSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
        }),
      policyNamesToAdd: z
        .array(PolicyNameSchema)
        .meta({
          description:
            'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
        })
        .exactOptional(),
      policyNamesToSkip: z
        .array(PolicyNameSchema)
        .meta({
          description:
            'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
