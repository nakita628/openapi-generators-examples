import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  StandardNameSchema,
  AnalysisSchemeLanguageSchema,
  AnalysisOptionsSchema,
} from '../components'

export const actionDefineAnalysisSchemeHandler = new Hono()
  .get(
    '/#Action=DefineAnalysisScheme',
    tbValidator(
      'query',
      Type.Object({
        DomainName: Type.String({
          pattern: '[a-z][a-z0-9\\-]+',
          minLength: 3,
          maxLength: 28,
          description:
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
        AnalysisScheme: Type.Object(
          {
            AnalysisSchemeName: StandardNameSchema,
            AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
            AnalysisOptions: Type.Optional(AnalysisOptionsSchema),
          },
          {
            description:
              'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
          },
        ),
        Action: Type.Literal('DefineAnalysisScheme'),
        Version: Type.Literal('2013-01-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DefineAnalysisScheme',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DefineAnalysisScheme'),
        Version: Type.Literal('2013-01-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
