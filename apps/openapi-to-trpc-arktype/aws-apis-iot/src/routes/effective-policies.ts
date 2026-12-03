import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetEffectivePoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const effectivePoliciesRouter = t.router({
  postEffectivePolicies: t.procedure
    .input(
      type({
        'thingName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'principal?': type('string').describe(
          'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
        ),
        'cognitoIdentityPoolId?': type('string').describe('The Cognito identity pool ID.'),
      }),
    )
    .output(GetEffectivePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
