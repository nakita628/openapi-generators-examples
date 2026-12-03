import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BaseExceptionSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  LimitExceededExceptionSchema,
  DefineAnalysisSchemeResponseSchema,
  StandardNameSchema,
  AnalysisSchemeLanguageSchema,
  AnalysisOptionsSchema,
  InvalidTypeExceptionSchema,
} from '../components'

export const actionDefineAnalysisSchemeHandler = new Hono()
  .get(
    '/#Action=DefineAnalysisScheme',
    describeRoute({
      operationId: 'GET_DefineAnalysisScheme',
      description:
        'Configures an analysis scheme that can be applied to a <code>text</code> or <code>text-array</code> field to define language-specific text processing options. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DefineAnalysisSchemeResponseSchema) } },
        },
        '480': {
          description: 'BaseException',
          content: { 'text/xml': { schema: resolver(BaseExceptionSchema) } },
        },
        '481': {
          description: 'InternalException',
          content: { 'text/xml': { schema: resolver(InternalExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'InvalidTypeException',
          content: { 'text/xml': { schema: resolver(InvalidTypeExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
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
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DefineAnalysisScheme',
    describeRoute({
      operationId: 'POST_DefineAnalysisScheme',
      description:
        'Configures an analysis scheme that can be applied to a <code>text</code> or <code>text-array</code> field to define language-specific text processing options. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DefineAnalysisSchemeResponseSchema) } },
        },
        '480': {
          description: 'BaseException',
          content: { 'text/xml': { schema: resolver(BaseExceptionSchema) } },
        },
        '481': {
          description: 'InternalException',
          content: { 'text/xml': { schema: resolver(InternalExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'InvalidTypeException',
          content: { 'text/xml': { schema: resolver(InvalidTypeExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DefineAnalysisScheme'", Version: "'2013-01-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
