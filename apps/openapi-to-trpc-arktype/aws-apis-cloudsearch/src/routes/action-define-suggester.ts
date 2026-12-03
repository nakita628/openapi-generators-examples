import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentSuggesterOptionsSchema, StandardNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDefineSuggesterRouter = t.router({
  getActionDefineSuggester: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/[a-z][a-z0-9\-]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
          .describe(
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        Suggester: type({
          SuggesterName: StandardNameSchema,
          DocumentSuggesterOptions: DocumentSuggesterOptionsSchema,
        }).describe(
          'Configuration information for a search suggester. Each suggester has a unique name and specifies the text field you want to use for suggestions. The following options can be configured for a suggester: <code>FuzzyMatching</code>, <code>SortExpression</code>. ',
        ),
        Action: "'DefineSuggester'",
        Version: "'2013-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDefineSuggester: t.procedure
    .input(type({ Action: "'DefineSuggester'", Version: "'2013-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
