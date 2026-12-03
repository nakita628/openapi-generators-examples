import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DefineAnalysisSchemeResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidTypeException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidTypeExceptionSchema)) },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ValidationException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DomainName: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]+/),
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 28, {
              expected: 'a string of at most 28 characters',
            }),
          ).annotate({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
          AnalysisScheme: Schema.Struct({
            AnalysisSchemeName: StandardNameSchema,
            AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
            AnalysisOptions: Schema.optionalKey(AnalysisOptionsSchema),
          }).annotate({
            description:
              'Configuration information for an analysis scheme. Each analysis scheme has a unique name and specifies the language of the text to be processed. The following options can be configured for an analysis scheme: <code>Synonyms</code>, <code>Stopwords</code>, <code>StemmingDictionary</code>, <code>JapaneseTokenizationDictionary</code> and <code>AlgorithmicStemming</code>.',
          }),
          Action: Schema.Literal('DefineAnalysisScheme'),
          Version: Schema.Literal('2013-01-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DefineAnalysisSchemeResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidTypeException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidTypeExceptionSchema)) },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ValidationException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DefineAnalysisScheme'),
          Version: Schema.Literal('2013-01-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
