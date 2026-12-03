import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PutImageRecipePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const PutImageRecipePolicyRouter = t.router({
  putPutImageRecipePolicy: t.procedure
    .input(
      type({
        imageRecipeArn: type('string')
          .and(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          )
          .describe(
            'The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to.',
          ),
        policy: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'),
          )
          .describe('The policy to apply.'),
      }),
    )
    .output(PutImageRecipePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
