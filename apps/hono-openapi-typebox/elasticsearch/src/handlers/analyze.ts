import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesIndexNameSchema,
  TypesFieldSchema,
  TypesAnalysisCharFilterSchema,
  TypesAnalysisTokenFilterSchema,
  TypesAnalysisTokenizerSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
  IndicesAnalyze200Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const analyzeHandler = new Hono()
  .get(
    '/_analyze',
    describeRoute({
      tags: ['indices'],
      summary: 'Get tokens from text analysis',
      description:
        'The analyze API performs analysis on a text string and returns the resulting tokens.\n\nGenerating excessive amount of tokens may cause a node to run out of memory.\nThe `index.analyze.max_token_count` setting enables you to limit the number of tokens that can be produced.\nIf more than this limit of tokens gets generated, an error occurs.\nThe `_analyze` endpoint without a specified index will always use `10000` as its limit.\n\n## Required authorization\n\n* Index privileges: `index`\n',
      externalDocs: {
        description: 'Learn more about text analysis',
        url: 'https://www.elastic.co/docs/manage-data/data-store/text-analysis',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/indices-analyze.html',
      },
      operationId: 'indices-analyze',
      responses: { '200': IndicesAnalyze200Response },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ index: Type.Optional(TypesIndexNameSchema) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          analyzer: Type.Optional(
            Type.String({
              description:
                'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
            }),
          ),
          attributes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            }),
          ),
          char_filter: Type.Optional(
            Type.Array(TypesAnalysisCharFilterSchema, {
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            }),
          ),
          explain: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, the response includes token attributes and additional details.',
              default: false,
            }),
          ),
          field: Type.Optional(TypesFieldSchema),
          filter: Type.Optional(
            Type.Array(TypesAnalysisTokenFilterSchema, {
              description: 'Array of token filters used to apply after the tokenizer.',
            }),
          ),
          normalizer: Type.Optional(
            Type.String({ description: 'Normalizer to use to convert text into a single token.' }),
          ),
          text: Type.Optional(IndicesAnalyzeTextToAnalyzeSchema),
          tokenizer: Type.Optional(TypesAnalysisTokenizerSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_analyze',
    describeRoute({
      tags: ['indices'],
      summary: 'Get tokens from text analysis',
      description:
        'The analyze API performs analysis on a text string and returns the resulting tokens.\n\nGenerating excessive amount of tokens may cause a node to run out of memory.\nThe `index.analyze.max_token_count` setting enables you to limit the number of tokens that can be produced.\nIf more than this limit of tokens gets generated, an error occurs.\nThe `_analyze` endpoint without a specified index will always use `10000` as its limit.\n\n## Required authorization\n\n* Index privileges: `index`\n',
      externalDocs: {
        description: 'Learn more about text analysis',
        url: 'https://www.elastic.co/docs/manage-data/data-store/text-analysis',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/indices-analyze.html',
      },
      operationId: 'indices-analyze-1',
      responses: { '200': IndicesAnalyze200Response },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ index: Type.Optional(TypesIndexNameSchema) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          analyzer: Type.Optional(
            Type.String({
              description:
                'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
            }),
          ),
          attributes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            }),
          ),
          char_filter: Type.Optional(
            Type.Array(TypesAnalysisCharFilterSchema, {
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            }),
          ),
          explain: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, the response includes token attributes and additional details.',
              default: false,
            }),
          ),
          field: Type.Optional(TypesFieldSchema),
          filter: Type.Optional(
            Type.Array(TypesAnalysisTokenFilterSchema, {
              description: 'Array of token filters used to apply after the tokenizer.',
            }),
          ),
          normalizer: Type.Optional(
            Type.String({ description: 'Normalizer to use to convert text into a single token.' }),
          ),
          text: Type.Optional(IndicesAnalyzeTextToAnalyzeSchema),
          tokenizer: Type.Optional(TypesAnalysisTokenizerSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
