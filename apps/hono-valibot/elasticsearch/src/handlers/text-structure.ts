import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesFieldSchema,
  TypesGrokPatternSchema,
  TextStructureTypesEcsCompatibilityTypeSchema,
  TextStructureTypesFormatTypeSchema,
  TextStructureFindStructureFindStructureFormatSchema,
} from '../components'

export const textStructureHandler = new Hono()
  .get(
    '/_text_structure/find_field_structure',
    sValidator(
      'query',
      v.object({
        column_names: v.optional(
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
        delimiter: v.optional(v.string()),
        documents_to_sample: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        ecs_compatibility: v.optional(TextStructureTypesEcsCompatibilityTypeSchema, 'disabled'),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        field: TypesFieldSchema,
        format: v.optional(TextStructureTypesFormatTypeSchema),
        grok_pattern: v.optional(TypesGrokPatternSchema),
        index: TypesIndexNameSchema,
        quote: v.optional(v.string()),
        should_trim_fields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        should_parse_recursively: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '25s'),
        timestamp_field: v.optional(TypesFieldSchema),
        timestamp_format: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_text_structure/find_message_structure',
    sValidator(
      'query',
      v.object({
        column_names: v.optional(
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
        delimiter: v.optional(v.string()),
        ecs_compatibility: v.optional(TextStructureTypesEcsCompatibilityTypeSchema, 'disabled'),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        format: v.optional(TextStructureTypesFormatTypeSchema),
        grok_pattern: v.optional(TypesGrokPatternSchema),
        quote: v.optional(v.string()),
        should_trim_fields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        should_parse_recursively: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '25s'),
        timestamp_field: v.optional(TypesFieldSchema),
        timestamp_format: v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        messages: v.pipe(
          v.array(v.string()),
          v.description('The list of messages you want to analyze.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/find_message_structure',
    sValidator(
      'query',
      v.object({
        column_names: v.optional(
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
        delimiter: v.optional(v.string()),
        ecs_compatibility: v.optional(TextStructureTypesEcsCompatibilityTypeSchema, 'disabled'),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        format: v.optional(TextStructureTypesFormatTypeSchema),
        grok_pattern: v.optional(TypesGrokPatternSchema),
        quote: v.optional(v.string()),
        should_trim_fields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        should_parse_recursively: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '25s'),
        timestamp_field: v.optional(TypesFieldSchema),
        timestamp_format: v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        messages: v.pipe(
          v.array(v.string()),
          v.description('The list of messages you want to analyze.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/find_structure',
    sValidator(
      'query',
      v.object({
        charset: v.optional(v.string()),
        column_names: v.optional(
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
        delimiter: v.optional(v.string()),
        ecs_compatibility: v.optional(v.string(), 'disabled'),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        format: v.optional(TextStructureFindStructureFindStructureFormatSchema),
        grok_pattern: v.optional(TypesGrokPatternSchema),
        has_header_row: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        line_merge_size_limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
        lines_to_sample: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        quote: v.optional(v.string()),
        should_trim_fields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        should_parse_recursively: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '25s'),
        timestamp_field: v.optional(TypesFieldSchema),
        timestamp_format: v.optional(v.string()),
      }),
    ),
    sValidator('json', v.array(v.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_text_structure/test_grok_pattern',
    sValidator('query', v.object({ ecs_compatibility: v.optional(v.string(), 'disabled') })),
    sValidator(
      'json',
      v.object({
        grok_pattern: v.pipe(
          TypesGrokPatternSchema,
          v.description('The Grok pattern to run on the text.'),
        ),
        text: v.pipe(
          v.array(v.string()),
          v.description('The lines of text to run the Grok pattern on.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/test_grok_pattern',
    sValidator('query', v.object({ ecs_compatibility: v.optional(v.string(), 'disabled') })),
    sValidator(
      'json',
      v.object({
        grok_pattern: v.pipe(
          TypesGrokPatternSchema,
          v.description('The Grok pattern to run on the text.'),
        ),
        text: v.pipe(
          v.array(v.string()),
          v.description('The lines of text to run the Grok pattern on.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
