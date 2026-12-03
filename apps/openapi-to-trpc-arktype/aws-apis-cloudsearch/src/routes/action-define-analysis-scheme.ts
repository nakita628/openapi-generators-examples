import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnalysisOptionsSchema,
  AnalysisSchemeLanguageSchema,
  StandardNameSchema,
} from '../components'

const t = initTRPC.create()

export const ActionDefineAnalysisSchemeRouter = t.router({
  getActionDefineAnalysisScheme: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/[a-z][a-z0-9\-]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
          .describe(
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        AnalysisScheme: type({
          AnalysisSchemeName: StandardNameSchema,
          AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
          'AnalysisOptions?': AnalysisOptionsSchema,
        }).describe(
          'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
        ),
        Action: "'DefineAnalysisScheme'",
        Version: "'2013-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDefineAnalysisScheme: t.procedure
    .input(type({ Action: "'DefineAnalysisScheme'", Version: "'2013-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
