import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CommonFieldSchema,
  CommonStringOrStringArraySchema,
  CommonAnalysisCharFilterSchema,
  CommonAnalysisTokenFilterSchema,
  CommonAnalysisTokenizerSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
} from '../components'

export const analyzeHandler = new Hono()
  .get(
    '/_analyze',
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(
          Type.String({ description: 'The name of the index to scope the operation.' }),
        ),
        pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        human: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        error_trace: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        source: Type.Optional(Type.String()),
        filter_path: Type.Optional(CommonStringOrStringArraySchema),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          analyzer: Type.Optional(
            Type.String({
              description:
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
            }),
          ),
          attributes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            }),
          ),
          char_filter: Type.Optional(
            Type.Array(CommonAnalysisCharFilterSchema, {
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            }),
          ),
          explain: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, the response includes token attributes and additional details.',
            }),
          ),
          field: Type.Optional(CommonFieldSchema),
          filter: Type.Optional(
            Type.Array(CommonAnalysisTokenFilterSchema, {
              description: 'Array of token filters used to apply after the tokenizer.',
            }),
          ),
          normalizer: Type.Optional(
            Type.String({ description: 'Normalizer to use to convert text into a single token.' }),
          ),
          text: Type.Optional(IndicesAnalyzeTextToAnalyzeSchema),
          tokenizer: Type.Optional(CommonAnalysisTokenizerSchema),
        },
        {
          description:
            'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_analyze',
    tbValidator(
      'query',
      Type.Object({
        index: Type.Optional(
          Type.String({ description: 'The name of the index to scope the operation.' }),
        ),
        pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        human: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        error_trace: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        source: Type.Optional(Type.String()),
        filter_path: Type.Optional(CommonStringOrStringArraySchema),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          analyzer: Type.Optional(
            Type.String({
              description:
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
            }),
          ),
          attributes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            }),
          ),
          char_filter: Type.Optional(
            Type.Array(CommonAnalysisCharFilterSchema, {
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            }),
          ),
          explain: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, the response includes token attributes and additional details.',
            }),
          ),
          field: Type.Optional(CommonFieldSchema),
          filter: Type.Optional(
            Type.Array(CommonAnalysisTokenFilterSchema, {
              description: 'Array of token filters used to apply after the tokenizer.',
            }),
          ),
          normalizer: Type.Optional(
            Type.String({ description: 'Normalizer to use to convert text into a single token.' }),
          ),
          text: Type.Optional(IndicesAnalyzeTextToAnalyzeSchema),
          tokenizer: Type.Optional(CommonAnalysisTokenizerSchema),
        },
        {
          description:
            'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
