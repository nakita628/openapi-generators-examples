import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListImageRecipesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImageRecipesRouter = t.router({
  postListImageRecipes: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'owner?': type("'Self' | 'Shared' | 'Amazon' | 'ThirdParty'").describe(
          'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
        ),
        'filters?': type(type(FilterSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
          ),
      }),
    )
    .output(ListImageRecipesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
