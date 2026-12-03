import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PutResourcePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const putResourcePolicyRouter = t.router({
  postPutResourcePolicy: t.procedure
    .input(
      type({
        policy: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe('Details of the resource policy.'),
        resourceArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
          ),
      }),
    )
    .output(PutResourcePolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
