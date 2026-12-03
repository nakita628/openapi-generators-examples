import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  TypesIndexNameSchema,
  TypesFieldSchema,
  TypesAnalysisCharFilterSchema,
  TypesAnalysisTokenFilterSchema,
  TypesAnalysisTokenizerSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
} from '../components'

export const analyzeHandler = new Hono()
  .get(
    '/_analyze',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.optionalKey(TypesIndexNameSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
            }),
          ),
          attributes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            }),
          ),
          char_filter: Schema.optionalKey(
            Schema.Array(TypesAnalysisCharFilterSchema).annotate({
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            }),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `true`, the response includes token attributes and additional details.',
          }),
          field: Schema.optionalKey(
            TypesFieldSchema.annotate({
              description:
                'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Array(TypesAnalysisTokenFilterSchema).annotate({
              description: 'Array of token filters used to apply after the tokenizer.',
            }),
          ),
          normalizer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Normalizer to use to convert text into a single token.',
            }),
          ),
          text: Schema.optionalKey(
            IndicesAnalyzeTextToAnalyzeSchema.annotate({
              description:
                'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
            }),
          ),
          tokenizer: Schema.optionalKey(
            TypesAnalysisTokenizerSchema.annotate({
              description: 'Tokenizer to use to convert text into tokens.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_analyze',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.optionalKey(TypesIndexNameSchema) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
            }),
          ),
          attributes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            }),
          ),
          char_filter: Schema.optionalKey(
            Schema.Array(TypesAnalysisCharFilterSchema).annotate({
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            }),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `true`, the response includes token attributes and additional details.',
          }),
          field: Schema.optionalKey(
            TypesFieldSchema.annotate({
              description:
                'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Array(TypesAnalysisTokenFilterSchema).annotate({
              description: 'Array of token filters used to apply after the tokenizer.',
            }),
          ),
          normalizer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Normalizer to use to convert text into a single token.',
            }),
          ),
          text: Schema.optionalKey(
            IndicesAnalyzeTextToAnalyzeSchema.annotate({
              description:
                'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
            }),
          ),
          tokenizer: Schema.optionalKey(
            TypesAnalysisTokenizerSchema.annotate({
              description: 'Tokenizer to use to convert text into tokens.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
