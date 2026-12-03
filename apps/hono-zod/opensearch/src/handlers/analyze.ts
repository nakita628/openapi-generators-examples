import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CommonFieldSchema,
  CommonAnalysisCharFilterSchema,
  CommonAnalysisTokenFilterSchema,
  CommonAnalysisTokenizerSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
} from '../components'

export const analyzeHandler = new Hono()
  .get(
    '/_analyze',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ description: 'The name of the index to scope the operation.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          analyzer: z
            .string()
            .meta({
              description:
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
            })
            .exactOptional(),
          attributes: z
            .array(z.string())
            .meta({
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            })
            .exactOptional(),
          char_filter: z
            .array(CommonAnalysisCharFilterSchema)
            .meta({
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            })
            .exactOptional(),
          explain: z
            .boolean()
            .meta({
              description:
                'If `true`, the response includes token attributes and additional details.',
            })
            .exactOptional(),
          field: CommonFieldSchema.exactOptional(),
          filter: z
            .array(CommonAnalysisTokenFilterSchema)
            .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
            .exactOptional(),
          normalizer: z
            .string()
            .meta({ description: 'Normalizer to use to convert text into a single token.' })
            .exactOptional(),
          text: IndicesAnalyzeTextToAnalyzeSchema.exactOptional(),
          tokenizer: CommonAnalysisTokenizerSchema.exactOptional(),
        })
        .meta({
          description:
            'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_analyze',
    sValidator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ description: 'The name of the index to scope the operation.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          analyzer: z
            .string()
            .meta({
              description:
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
            })
            .exactOptional(),
          attributes: z
            .array(z.string())
            .meta({
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            })
            .exactOptional(),
          char_filter: z
            .array(CommonAnalysisCharFilterSchema)
            .meta({
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            })
            .exactOptional(),
          explain: z
            .boolean()
            .meta({
              description:
                'If `true`, the response includes token attributes and additional details.',
            })
            .exactOptional(),
          field: CommonFieldSchema.exactOptional(),
          filter: z
            .array(CommonAnalysisTokenFilterSchema)
            .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
            .exactOptional(),
          normalizer: z
            .string()
            .meta({ description: 'Normalizer to use to convert text into a single token.' })
            .exactOptional(),
          text: IndicesAnalyzeTextToAnalyzeSchema.exactOptional(),
          tokenizer: CommonAnalysisTokenizerSchema.exactOptional(),
        })
        .meta({
          description:
            'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
