import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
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
      z.object({
        column_names: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        delimiter: z.string().exactOptional(),
        documents_to_sample: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1000)
          .exactOptional(),
        ecs_compatibility:
          TextStructureTypesEcsCompatibilityTypeSchema.default('disabled').exactOptional(),
        explain: z.stringbool().default(false).exactOptional(),
        field: TypesFieldSchema,
        format: TextStructureTypesFormatTypeSchema.exactOptional(),
        grok_pattern: TypesGrokPatternSchema.exactOptional(),
        index: TypesIndexNameSchema,
        quote: z.string().exactOptional(),
        should_trim_fields: z.stringbool().exactOptional(),
        should_parse_recursively: z.stringbool().default(false).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('25s')
          .exactOptional(),
        timestamp_field: TypesFieldSchema.exactOptional(),
        timestamp_format: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_text_structure/find_message_structure',
    sValidator(
      'query',
      z.object({
        column_names: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        delimiter: z.string().exactOptional(),
        ecs_compatibility:
          TextStructureTypesEcsCompatibilityTypeSchema.default('disabled').exactOptional(),
        explain: z.stringbool().default(false).exactOptional(),
        format: TextStructureTypesFormatTypeSchema.exactOptional(),
        grok_pattern: TypesGrokPatternSchema.exactOptional(),
        quote: z.string().exactOptional(),
        should_trim_fields: z.stringbool().exactOptional(),
        should_parse_recursively: z.stringbool().default(false).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('25s')
          .exactOptional(),
        timestamp_field: TypesFieldSchema.exactOptional(),
        timestamp_format: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        messages: z
          .array(z.string())
          .meta({ description: 'The list of messages you want to analyze.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/find_message_structure',
    sValidator(
      'query',
      z.object({
        column_names: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        delimiter: z.string().exactOptional(),
        ecs_compatibility:
          TextStructureTypesEcsCompatibilityTypeSchema.default('disabled').exactOptional(),
        explain: z.stringbool().default(false).exactOptional(),
        format: TextStructureTypesFormatTypeSchema.exactOptional(),
        grok_pattern: TypesGrokPatternSchema.exactOptional(),
        quote: z.string().exactOptional(),
        should_trim_fields: z.stringbool().exactOptional(),
        should_parse_recursively: z.stringbool().default(false).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('25s')
          .exactOptional(),
        timestamp_field: TypesFieldSchema.exactOptional(),
        timestamp_format: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        messages: z
          .array(z.string())
          .meta({ description: 'The list of messages you want to analyze.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/find_structure',
    sValidator(
      'query',
      z.object({
        charset: z.string().exactOptional(),
        column_names: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        delimiter: z.string().exactOptional(),
        ecs_compatibility: z.string().default('disabled').exactOptional(),
        explain: z.stringbool().default(false).exactOptional(),
        format: TextStructureFindStructureFindStructureFormatSchema.exactOptional(),
        grok_pattern: TypesGrokPatternSchema.exactOptional(),
        has_header_row: z.stringbool().exactOptional(),
        line_merge_size_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10000)
          .exactOptional(),
        lines_to_sample: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1000)
          .exactOptional(),
        quote: z.string().exactOptional(),
        should_trim_fields: z.stringbool().exactOptional(),
        should_parse_recursively: z.stringbool().default(false).exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('25s')
          .exactOptional(),
        timestamp_field: TypesFieldSchema.exactOptional(),
        timestamp_format: z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.array(z.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_text_structure/test_grok_pattern',
    sValidator(
      'query',
      z.object({ ecs_compatibility: z.string().default('disabled').exactOptional() }),
    ),
    sValidator(
      'json',
      z.object({
        grok_pattern: TypesGrokPatternSchema.meta({
          description: 'The Grok pattern to run on the text.',
        }),
        text: z
          .array(z.string())
          .meta({ description: 'The lines of text to run the Grok pattern on.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/test_grok_pattern',
    sValidator(
      'query',
      z.object({ ecs_compatibility: z.string().default('disabled').exactOptional() }),
    ),
    sValidator(
      'json',
      z.object({
        grok_pattern: TypesGrokPatternSchema.meta({
          description: 'The Grok pattern to run on the text.',
        }),
        text: z
          .array(z.string())
          .meta({ description: 'The lines of text to run the Grok pattern on.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
