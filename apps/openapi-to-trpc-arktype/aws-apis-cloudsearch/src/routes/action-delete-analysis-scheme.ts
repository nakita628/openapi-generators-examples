import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteAnalysisSchemeRouter = t.router({
  getActionDeleteAnalysisScheme: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/[a-z][a-z0-9\-]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
          .describe(
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        AnalysisSchemeName: type('string')
          .and(/[a-z][a-z0-9_]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
          ),
        Action: "'DeleteAnalysisScheme'",
        Version: "'2013-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAnalysisScheme: t.procedure
    .input(type({ Action: "'DeleteAnalysisScheme'", Version: "'2013-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
