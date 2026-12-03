import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetContainerRecipePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const GetContainerRecipePolicyContainerRecipeArnRouter = t.router({
  getGetContainerRecipePolicyContainerRecipeArn: t.procedure
    .input(
      type({
        containerRecipeArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        ),
      }),
    )
    .output(GetContainerRecipePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
