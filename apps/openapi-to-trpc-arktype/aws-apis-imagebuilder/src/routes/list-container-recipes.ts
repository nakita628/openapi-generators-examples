import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListContainerRecipesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListContainerRecipesRouter = t.router({
  postListContainerRecipes: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'owner?': type("'Self' | 'Shared' | 'Amazon' | 'ThirdParty'").describe(
          'Returns container recipes belonging to the specified owner, that have been shared with you. You can omit this field to return container recipes belonging to your account.',
        ),
        'filters?': type(type(FilterSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>containerType</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
          ),
      }),
    )
    .output(ListContainerRecipesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
