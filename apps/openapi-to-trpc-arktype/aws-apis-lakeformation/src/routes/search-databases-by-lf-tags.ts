import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LFTagSchema, SearchDatabasesByLFTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const SearchDatabasesByLFTagsRouter = t.router({
  postSearchDatabasesByLFTags: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CatalogId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        Expression: type(LFTagSchema)
          .array()
          .describe(
            'A list of conditions (<code>LFTag</code> structures) to search for in database resources.',
          ),
      }),
    )
    .output(SearchDatabasesByLFTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
