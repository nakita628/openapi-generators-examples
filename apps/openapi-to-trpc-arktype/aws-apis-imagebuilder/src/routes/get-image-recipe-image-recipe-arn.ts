import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetImageRecipeResponseSchema } from '../components'

const t = initTRPC.create()

export const GetImageRecipeImageRecipeArnRouter = t.router({
  getGetImageRecipeImageRecipeArn: t.procedure
    .input(
      type({
        imageRecipeArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        ),
      }),
    )
    .output(GetImageRecipeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
