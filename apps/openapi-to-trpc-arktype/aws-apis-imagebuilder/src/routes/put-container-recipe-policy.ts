import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PutContainerRecipePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const PutContainerRecipePolicyRouter = t.router({
  putPutContainerRecipePolicy: t.procedure
    .input(
      type({
        containerRecipeArn: type('string')
          .and(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          )
          .describe(
            'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
          ),
        policy: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'),
          )
          .describe('The policy to apply to the container recipe.'),
      }),
    )
    .output(PutContainerRecipePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
