import { t, type UnwrapSchema } from 'elysia'
import {
  CommonAnalysisCharFilterSchema,
  CommonAnalysisTokenFilterSchema,
  CommonAnalysisTokenizerSchema,
  CommonFieldSchema,
  IndicesAnalyzeAnalyzeDetailSchema,
  IndicesAnalyzeAnalyzeTokenSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
} from '../../components/schemas'

export const AnalyzeModel = {
  indicesAnalyze0Query: t.Object({
    index: t.Optional(t.String({ description: 'The name of the index to scope the operation.' })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesAnalyze0Body: t.Object(
    {
      analyzer: t.Optional(
        t.String({
          description:
            "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
        }),
      ),
      attributes: t.Optional(
        t.Array(t.String(), {
          description:
            'Array of token attributes used to filter the output of the `explain` parameter.',
        }),
      ),
      char_filter: t.Optional(
        t.Array(CommonAnalysisCharFilterSchema, {
          description:
            'Array of character filters used to preprocess characters before the tokenizer.',
        }),
      ),
      explain: t.Optional(
        t.Boolean({
          description: 'If `true`, the response includes token attributes and additional details.',
        }),
      ),
      field: t.Optional(CommonFieldSchema),
      filter: t.Optional(
        t.Array(CommonAnalysisTokenFilterSchema, {
          description: 'Array of token filters used to apply after the tokenizer.',
        }),
      ),
      normalizer: t.Optional(
        t.String({ description: 'Normalizer to use to convert text into a single token.' }),
      ),
      text: t.Optional(IndicesAnalyzeTextToAnalyzeSchema),
      tokenizer: t.Optional(CommonAnalysisTokenizerSchema),
    },
    {
      description:
        'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
    },
  ),
  indicesAnalyze0Response200: t.Object({
    detail: t.Optional(IndicesAnalyzeAnalyzeDetailSchema),
    tokens: t.Optional(t.Array(IndicesAnalyzeAnalyzeTokenSchema)),
  }),
  indicesAnalyze1Query: t.Object({
    index: t.Optional(t.String({ description: 'The name of the index to scope the operation.' })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesAnalyze1Body: t.Object(
    {
      analyzer: t.Optional(
        t.String({
          description:
            "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
        }),
      ),
      attributes: t.Optional(
        t.Array(t.String(), {
          description:
            'Array of token attributes used to filter the output of the `explain` parameter.',
        }),
      ),
      char_filter: t.Optional(
        t.Array(CommonAnalysisCharFilterSchema, {
          description:
            'Array of character filters used to preprocess characters before the tokenizer.',
        }),
      ),
      explain: t.Optional(
        t.Boolean({
          description: 'If `true`, the response includes token attributes and additional details.',
        }),
      ),
      field: t.Optional(CommonFieldSchema),
      filter: t.Optional(
        t.Array(CommonAnalysisTokenFilterSchema, {
          description: 'Array of token filters used to apply after the tokenizer.',
        }),
      ),
      normalizer: t.Optional(
        t.String({ description: 'Normalizer to use to convert text into a single token.' }),
      ),
      text: t.Optional(IndicesAnalyzeTextToAnalyzeSchema),
      tokenizer: t.Optional(CommonAnalysisTokenizerSchema),
    },
    {
      description:
        'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
    },
  ),
  indicesAnalyze1Response200: t.Object({
    detail: t.Optional(IndicesAnalyzeAnalyzeDetailSchema),
    tokens: t.Optional(t.Array(IndicesAnalyzeAnalyzeTokenSchema)),
  }),
  indicesAnalyze2Params: t.Object({ alias: t.String() }),
  indicesAnalyze2Query: t.Object({
    index: t.Optional(t.String({ description: 'The name of the index to scope the operation.' })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesAnalyze2Body: t.Object(
    {
      analyzer: t.Optional(
        t.String({
          description:
            "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
        }),
      ),
      attributes: t.Optional(
        t.Array(t.String(), {
          description:
            'Array of token attributes used to filter the output of the `explain` parameter.',
        }),
      ),
      char_filter: t.Optional(
        t.Array(CommonAnalysisCharFilterSchema, {
          description:
            'Array of character filters used to preprocess characters before the tokenizer.',
        }),
      ),
      explain: t.Optional(
        t.Boolean({
          description: 'If `true`, the response includes token attributes and additional details.',
        }),
      ),
      field: t.Optional(CommonFieldSchema),
      filter: t.Optional(
        t.Array(CommonAnalysisTokenFilterSchema, {
          description: 'Array of token filters used to apply after the tokenizer.',
        }),
      ),
      normalizer: t.Optional(
        t.String({ description: 'Normalizer to use to convert text into a single token.' }),
      ),
      text: t.Optional(IndicesAnalyzeTextToAnalyzeSchema),
      tokenizer: t.Optional(CommonAnalysisTokenizerSchema),
    },
    {
      description:
        'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
    },
  ),
  indicesAnalyze2Response200: t.Object({
    detail: t.Optional(IndicesAnalyzeAnalyzeDetailSchema),
    tokens: t.Optional(t.Array(IndicesAnalyzeAnalyzeTokenSchema)),
  }),
  indicesAnalyze3Params: t.Object({ alias: t.String() }),
  indicesAnalyze3Query: t.Object({
    index: t.Optional(t.String({ description: 'The name of the index to scope the operation.' })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesAnalyze3Body: t.Object(
    {
      analyzer: t.Optional(
        t.String({
          description:
            "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
        }),
      ),
      attributes: t.Optional(
        t.Array(t.String(), {
          description:
            'Array of token attributes used to filter the output of the `explain` parameter.',
        }),
      ),
      char_filter: t.Optional(
        t.Array(CommonAnalysisCharFilterSchema, {
          description:
            'Array of character filters used to preprocess characters before the tokenizer.',
        }),
      ),
      explain: t.Optional(
        t.Boolean({
          description: 'If `true`, the response includes token attributes and additional details.',
        }),
      ),
      field: t.Optional(CommonFieldSchema),
      filter: t.Optional(
        t.Array(CommonAnalysisTokenFilterSchema, {
          description: 'Array of token filters used to apply after the tokenizer.',
        }),
      ),
      normalizer: t.Optional(
        t.String({ description: 'Normalizer to use to convert text into a single token.' }),
      ),
      text: t.Optional(IndicesAnalyzeTextToAnalyzeSchema),
      tokenizer: t.Optional(CommonAnalysisTokenizerSchema),
    },
    {
      description:
        'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
    },
  ),
  indicesAnalyze3Response200: t.Object({
    detail: t.Optional(IndicesAnalyzeAnalyzeDetailSchema),
    tokens: t.Optional(t.Array(IndicesAnalyzeAnalyzeTokenSchema)),
  }),
} as const

export type AnalyzeModel = {
  [k in keyof typeof AnalyzeModel]: UnwrapSchema<(typeof AnalyzeModel)[k]>
}
