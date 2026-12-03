import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TypesIndexNameSchema,
  TypesFieldSchema,
  TypesAnalysisCharFilterSchema,
  TypesAnalysisTokenFilterSchema,
  TypesAnalysisTokenizerSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
  IndicesAnalyze200Response,
} from '../components'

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
    validator('query', v.partial(v.object({ index: TypesIndexNameSchema }))),
    validator(
      'json',
      v.object({
        analyzer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
            ),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of token attributes used to filter the output of the `explain` parameter.',
            ),
          ),
        ),
        char_filter: v.optional(
          v.pipe(
            v.array(TypesAnalysisCharFilterSchema),
            v.description(
              'Array of character filters used to preprocess characters before the tokenizer.',
            ),
          ),
        ),
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response includes token attributes and additional details.',
          ),
        ),
        field: v.optional(
          v.pipe(
            TypesFieldSchema,
            v.description(
              'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.array(TypesAnalysisTokenFilterSchema),
            v.description('Array of token filters used to apply after the tokenizer.'),
          ),
        ),
        normalizer: v.optional(
          v.pipe(
            v.string(),
            v.description('Normalizer to use to convert text into a single token.'),
          ),
        ),
        text: v.optional(
          v.pipe(
            IndicesAnalyzeTextToAnalyzeSchema,
            v.description(
              'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
            ),
          ),
        ),
        tokenizer: v.optional(
          v.pipe(
            TypesAnalysisTokenizerSchema,
            v.description('Tokenizer to use to convert text into tokens.'),
          ),
        ),
      }),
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
    validator('query', v.partial(v.object({ index: TypesIndexNameSchema }))),
    validator(
      'json',
      v.object({
        analyzer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
            ),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of token attributes used to filter the output of the `explain` parameter.',
            ),
          ),
        ),
        char_filter: v.optional(
          v.pipe(
            v.array(TypesAnalysisCharFilterSchema),
            v.description(
              'Array of character filters used to preprocess characters before the tokenizer.',
            ),
          ),
        ),
        explain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response includes token attributes and additional details.',
          ),
        ),
        field: v.optional(
          v.pipe(
            TypesFieldSchema,
            v.description(
              'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.array(TypesAnalysisTokenFilterSchema),
            v.description('Array of token filters used to apply after the tokenizer.'),
          ),
        ),
        normalizer: v.optional(
          v.pipe(
            v.string(),
            v.description('Normalizer to use to convert text into a single token.'),
          ),
        ),
        text: v.optional(
          v.pipe(
            IndicesAnalyzeTextToAnalyzeSchema,
            v.description(
              'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
            ),
          ),
        ),
        tokenizer: v.optional(
          v.pipe(
            TypesAnalysisTokenizerSchema,
            v.description('Tokenizer to use to convert text into tokens.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
