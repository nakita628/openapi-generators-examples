import { t, type UnwrapSchema } from 'elysia'
import {
  AnalysisOptionsSchema,
  AnalysisSchemeLanguageSchema,
  StandardNameSchema,
} from '../../components/schemas'

export const ActionDefineanalysisschemeModel = {
  GET_DefineAnalysisSchemeQuery: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
    AnalysisScheme: t.ObjectString(
      {
        AnalysisSchemeName: StandardNameSchema,
        AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
        AnalysisOptions: t.Optional(AnalysisOptionsSchema),
      },
      {
        description:
          'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
      },
    ),
    Action: t.Literal('DefineAnalysisScheme'),
    Version: t.Literal('2013-01-01'),
  }),
  GET_DefineAnalysisSchemeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DefineAnalysisSchemeQuery: t.Object({
    Action: t.Literal('DefineAnalysisScheme'),
    Version: t.Literal('2013-01-01'),
  }),
  POST_DefineAnalysisSchemeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDefineanalysisschemeModel = {
  [k in keyof typeof ActionDefineanalysisschemeModel]: UnwrapSchema<
    (typeof ActionDefineanalysisschemeModel)[k]
  >
}
