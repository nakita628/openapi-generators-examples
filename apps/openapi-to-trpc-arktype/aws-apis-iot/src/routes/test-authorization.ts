import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AuthInfoSchema, PolicyNameSchema, TestAuthorizationResponseSchema } from '../components'

const t = initTRPC.create()

export const testAuthorizationRouter = t.router({
  postTestAuthorization: t.procedure
    .input(
      type({
        'clientId?': 'string',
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
    )
    .output(TestAuthorizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
