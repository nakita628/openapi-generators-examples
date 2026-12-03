import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListComponentsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListComponentsRouter = t.router({
  postListComponents: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'owner?': type("'Self' | 'Shared' | 'Amazon' | 'ThirdParty'").describe(
          'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
        ),
        'filters?': type(type(FilterSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
          ),
        'byName?': type('boolean').describe(
          'Returns the list of components for the specified name.',
        ),
      }),
    )
    .output(ListComponentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
