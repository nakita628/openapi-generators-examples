import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DomainSchema, ListRecipesResponseSchema, RecipeProviderSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListRecipesRouter = t.router({
  postXAmzTargetAmazonPersonalizeListRecipes: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'recipeProvider?': type(RecipeProviderSchema).and(
          type('unknown').describe('The default is <code>SERVICE</code>.'),
        ),
        'domain?': type(DomainSchema).and(
          type('unknown').describe(
            " Filters returned recipes by domain for a Domain dataset group. Only recipes (Domain dataset group use cases) for this domain are included in the response. If you don't specify a domain, all recipes are returned. ",
          ),
        ),
      }),
    )
    .output(ListRecipesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
