import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IngestTypesPipelineConfigSchema,
  TextStructureFindStructureFindStructureFormatSchema,
  TextStructureTestGrokPatternMatchedTextSchema,
  TextStructureTypesEcsCompatibilityTypeSchema,
  TextStructureTypesFieldStatSchema,
  TextStructureTypesFormatTypeSchema,
  TypesDurationSchema,
  TypesFieldSchema,
  TypesGrokPatternSchema,
  TypesIndexNameSchema,
  TypesMappingTypeMappingSchema,
  TypesUintSchema,
} from '../components'

const t = initTRPC.create()

export const textStructureRouter = t.router({
  getTextStructureFindFieldStructure: t.procedure
    .input(
      type({
        'column_names?': 'string | string[]',
        'delimiter?': 'string',
        'documents_to_sample?': TypesUintSchema,
        'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
        'explain?': 'boolean',
        field: TypesFieldSchema,
        'format?': TextStructureTypesFormatTypeSchema,
        'grok_pattern?': TypesGrokPatternSchema,
        index: TypesIndexNameSchema,
        'quote?': 'string',
        'should_trim_fields?': 'boolean',
        'should_parse_recursively?': 'boolean',
        'timeout?': TypesDurationSchema,
        'timestamp_field?': TypesFieldSchema,
        'timestamp_format?': 'string',
      }),
    )
    .output(
      type({
        charset: 'string',
        'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
        field_stats: type({ '[string]': TextStructureTypesFieldStatSchema }),
        format: TextStructureTypesFormatTypeSchema,
        'grok_pattern?': TypesGrokPatternSchema,
        'java_timestamp_formats?': 'string[]',
        'joda_timestamp_formats?': 'string[]',
        ingest_pipeline: IngestTypesPipelineConfigSchema,
        mappings: TypesMappingTypeMappingSchema,
        'multiline_start_pattern?': 'string',
        need_client_timezone: 'boolean',
        num_lines_analyzed: 'number',
        num_messages_analyzed: 'number',
        sample_start: 'string',
        'timestamp_field?': TypesFieldSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTextStructureFindMessageStructure: t.procedure
    .input(
      type({
        'column_names?': 'string | string[]',
        'delimiter?': 'string',
        'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
        'explain?': 'boolean',
        'format?': TextStructureTypesFormatTypeSchema,
        'grok_pattern?': TypesGrokPatternSchema,
        'quote?': 'string',
        'should_trim_fields?': 'boolean',
        'should_parse_recursively?': 'boolean',
        'timeout?': TypesDurationSchema,
        'timestamp_field?': TypesFieldSchema,
        'timestamp_format?': 'string',
        messages: type('string[]').describe('The list of messages you want to analyze.'),
      }),
    )
    .output(
      type({
        charset: 'string',
        'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
        field_stats: type({ '[string]': TextStructureTypesFieldStatSchema }),
        format: TextStructureTypesFormatTypeSchema,
        'grok_pattern?': TypesGrokPatternSchema,
        'java_timestamp_formats?': 'string[]',
        'joda_timestamp_formats?': 'string[]',
        ingest_pipeline: IngestTypesPipelineConfigSchema,
        mappings: TypesMappingTypeMappingSchema,
        'multiline_start_pattern?': 'string',
        need_client_timezone: 'boolean',
        num_lines_analyzed: 'number',
        num_messages_analyzed: 'number',
        sample_start: 'string',
        'timestamp_field?': TypesFieldSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTextStructureFindMessageStructure: t.procedure
    .input(
      type({
        'column_names?': 'string | string[]',
        'delimiter?': 'string',
        'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
        'explain?': 'boolean',
        'format?': TextStructureTypesFormatTypeSchema,
        'grok_pattern?': TypesGrokPatternSchema,
        'quote?': 'string',
        'should_trim_fields?': 'boolean',
        'should_parse_recursively?': 'boolean',
        'timeout?': TypesDurationSchema,
        'timestamp_field?': TypesFieldSchema,
        'timestamp_format?': 'string',
        messages: type('string[]').describe('The list of messages you want to analyze.'),
      }),
    )
    .output(
      type({
        charset: 'string',
        'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
        field_stats: type({ '[string]': TextStructureTypesFieldStatSchema }),
        format: TextStructureTypesFormatTypeSchema,
        'grok_pattern?': TypesGrokPatternSchema,
        'java_timestamp_formats?': 'string[]',
        'joda_timestamp_formats?': 'string[]',
        ingest_pipeline: IngestTypesPipelineConfigSchema,
        mappings: TypesMappingTypeMappingSchema,
        'multiline_start_pattern?': 'string',
        need_client_timezone: 'boolean',
        num_lines_analyzed: 'number',
        num_messages_analyzed: 'number',
        sample_start: 'string',
        'timestamp_field?': TypesFieldSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTextStructureFindStructure: t.procedure
    .input(
      type({
        'charset?': 'string',
        'column_names?': 'string | string[]',
        'delimiter?': 'string',
        'ecs_compatibility?': 'string',
        'explain?': 'boolean',
        'format?': TextStructureFindStructureFindStructureFormatSchema,
        'grok_pattern?': TypesGrokPatternSchema,
        'has_header_row?': 'boolean',
        'line_merge_size_limit?': TypesUintSchema,
        'lines_to_sample?': TypesUintSchema,
        'quote?': 'string',
        'should_trim_fields?': 'boolean',
        'should_parse_recursively?': 'boolean',
        'timeout?': TypesDurationSchema,
        'timestamp_field?': TypesFieldSchema,
        'timestamp_format?': 'string',
        body: type(type({})).array(),
      }),
    )
    .output(
      type({
        charset: type('string').describe('The character encoding used to parse the text.'),
        'has_header_row?': 'boolean',
        has_byte_order_marker: type('boolean').describe(
          'For UTF character encodings, it indicates whether the text begins with a byte order marker.',
        ),
        format: type('string').describe(
          'Valid values include `ndjson`, `xml`, `delimited`, and `semi_structured_text`.',
        ),
        field_stats: type({ '[string]': TextStructureTypesFieldStatSchema }).describe(
          'The most common values of each field, plus basic numeric statistics for the numeric `page_count` field.\nThis information may provide clues that the data needs to be cleaned or transformed prior to use by other Elastic Stack functionality.',
        ),
        sample_start: type('string').describe(
          'The first two messages in the text verbatim.\nThis may help diagnose parse errors or accidental uploads of the wrong text.',
        ),
        num_messages_analyzed: type('number').describe(
          'The number of distinct messages the lines contained.\nFor NDJSON, this value is the same as `num_lines_analyzed`.\nFor other text formats, messages can span several lines.',
        ),
        mappings: TypesMappingTypeMappingSchema.describe(
          'Some suitable mappings for an index into which the data could be ingested.',
        ),
        'quote?': 'string',
        'delimiter?': 'string',
        need_client_timezone: type('boolean').describe(
          'If a timestamp format is detected that does not include a timezone, `need_client_timezone` is `true`.\nThe server that parses the text must therefore be told the correct timezone by the client.',
        ),
        num_lines_analyzed: type('number').describe(
          'The number of lines of the text that were analyzed.',
        ),
        'column_names?': type('string[]').describe(
          'If `format` is `delimited`, the `column_names` field lists the column names in the order they appear in the sample.',
        ),
        'explanation?': 'string[]',
        'grok_pattern?': TypesGrokPatternSchema,
        'multiline_start_pattern?': 'string',
        'exclude_lines_pattern?': 'string',
        'java_timestamp_formats?': type('string[]').describe(
          'The Java time formats recognized in the time fields.\nElasticsearch mappings and ingest pipelines use this format.',
        ),
        'joda_timestamp_formats?': type('string[]').describe(
          'Information that is used to tell Logstash how to parse timestamps.',
        ),
        'timestamp_field?': TypesFieldSchema.describe(
          'The field considered most likely to be the primary timestamp of each document.',
        ),
        'should_trim_fields?': 'boolean',
        ingest_pipeline: IngestTypesPipelineConfigSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTextStructureTestGrokPattern: t.procedure
    .input(
      type({
        'ecs_compatibility?': 'string',
        grok_pattern: TypesGrokPatternSchema.describe('The Grok pattern to run on the text.'),
        text: type('string[]').describe('The lines of text to run the Grok pattern on.'),
      }),
    )
    .output(type({ matches: type(TextStructureTestGrokPatternMatchedTextSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTextStructureTestGrokPattern: t.procedure
    .input(
      type({
        'ecs_compatibility?': 'string',
        grok_pattern: TypesGrokPatternSchema.describe('The Grok pattern to run on the text.'),
        text: type('string[]').describe('The lines of text to run the Grok pattern on.'),
      }),
    )
    .output(type({ matches: type(TextStructureTestGrokPatternMatchedTextSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
