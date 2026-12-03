import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        index: v.optional(
          v.pipe(v.string(), v.description('The name of the index to scope the operation.')),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            analyzer: v.pipe(
              v.string(),
              v.description(
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
              ),
            ),
            attributes: v.pipe(
              v.array(v.string()),
              v.description(
                'Array of token attributes used to filter the output of the `explain` parameter.',
              ),
            ),
            char_filter: v.pipe(
              v.array(CommonAnalysisCharFilterSchema),
              v.description(
                'Array of character filters used to preprocess characters before the tokenizer.',
              ),
            ),
            explain: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, the response includes token attributes and additional details.',
              ),
            ),
            field: CommonFieldSchema,
            filter: v.pipe(
              v.array(CommonAnalysisTokenFilterSchema),
              v.description('Array of token filters used to apply after the tokenizer.'),
            ),
            normalizer: v.pipe(
              v.string(),
              v.description('Normalizer to use to convert text into a single token.'),
            ),
            text: IndicesAnalyzeTextToAnalyzeSchema,
            tokenizer: CommonAnalysisTokenizerSchema,
          }),
        ),
        v.description(
          'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_analyze',
    sValidator(
      'query',
      v.object({
        index: v.optional(
          v.pipe(v.string(), v.description('The name of the index to scope the operation.')),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            analyzer: v.pipe(
              v.string(),
              v.description(
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
              ),
            ),
            attributes: v.pipe(
              v.array(v.string()),
              v.description(
                'Array of token attributes used to filter the output of the `explain` parameter.',
              ),
            ),
            char_filter: v.pipe(
              v.array(CommonAnalysisCharFilterSchema),
              v.description(
                'Array of character filters used to preprocess characters before the tokenizer.',
              ),
            ),
            explain: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, the response includes token attributes and additional details.',
              ),
            ),
            field: CommonFieldSchema,
            filter: v.pipe(
              v.array(CommonAnalysisTokenFilterSchema),
              v.description('Array of token filters used to apply after the tokenizer.'),
            ),
            normalizer: v.pipe(
              v.string(),
              v.description('Normalizer to use to convert text into a single token.'),
            ),
            text: IndicesAnalyzeTextToAnalyzeSchema,
            tokenizer: CommonAnalysisTokenizerSchema,
          }),
        ),
        v.description(
          'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
