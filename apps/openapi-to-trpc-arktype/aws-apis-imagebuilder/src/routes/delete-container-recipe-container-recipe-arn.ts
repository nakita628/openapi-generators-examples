import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteContainerRecipeResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteContainerRecipeContainerRecipeArnRouter = t.router({
  deleteDeleteContainerRecipeContainerRecipeArn: t.procedure
    .input(
      type({
        containerRecipeArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        ),
      }),
    )
    .output(DeleteContainerRecipeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
