import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('query', Type.Object({ index: Type.Optional(TypesIndexNameSchema) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_analyze',
    tbValidator('query', Type.Object({ index: Type.Optional(TypesIndexNameSchema) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
