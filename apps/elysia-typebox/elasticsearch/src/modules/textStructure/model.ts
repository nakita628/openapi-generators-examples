import { t, type UnwrapSchema } from 'elysia'
import {
  TypesFieldSchema,
  TypesGrokPatternSchema,
  TypesMappingTypeMappingSchema,
  IngestTypesPipelineConfigSchema,
  TextStructureTypesEcsCompatibilityTypeSchema,
  TextStructureTypesFieldStatSchema,
  TextStructureTypesFormatTypeSchema,
  TextStructureTestGrokPatternMatchedTextSchema,
} from '../../components/schemas'

export const TextStructureModel = {
  textStructureFindFieldStructureQuery: t.Object({
    column_names: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    delimiter: t.Optional(t.String()),
    documents_to_sample: t.Optional(t.Number()),
    ecs_compatibility: t.Optional(t.UnionEnum(['disabled', 'v1'], { default: undefined })),
    explain: t.Optional(t.Boolean({ default: false })),
    field: t.String({
      description:
        "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
    }),
    format: t.Optional(
      t.UnionEnum(['delimited', 'ndjson', 'semi_structured_text', 'xml'], { default: undefined }),
    ),
    grok_pattern: t.Optional(t.String()),
    index: t.String(),
    quote: t.Optional(t.String()),
    should_trim_fields: t.Optional(t.Boolean()),
    should_parse_recursively: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timestamp_field: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    timestamp_format: t.Optional(t.String()),
  }),
  textStructureFindFieldStructureResponse200: t.Object({
    charset: t.String(),
    ecs_compatibility: t.Optional(TextStructureTypesEcsCompatibilityTypeSchema),
    field_stats: t.Record(t.String(), TextStructureTypesFieldStatSchema),
    format: TextStructureTypesFormatTypeSchema,
    grok_pattern: t.Optional(TypesGrokPatternSchema),
    java_timestamp_formats: t.Optional(t.Array(t.String())),
    joda_timestamp_formats: t.Optional(t.Array(t.String())),
    ingest_pipeline: IngestTypesPipelineConfigSchema,
    mappings: TypesMappingTypeMappingSchema,
    multiline_start_pattern: t.Optional(t.String()),
    need_client_timezone: t.Boolean(),
    num_lines_analyzed: t.Number(),
    num_messages_analyzed: t.Number(),
    sample_start: t.String(),
    timestamp_field: t.Optional(TypesFieldSchema),
  }),
  textStructureFindMessageStructureQuery: t.Object({
    column_names: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    delimiter: t.Optional(t.String()),
    ecs_compatibility: t.Optional(t.UnionEnum(['disabled', 'v1'], { default: undefined })),
    explain: t.Optional(t.Boolean({ default: false })),
    format: t.Optional(
      t.UnionEnum(['delimited', 'ndjson', 'semi_structured_text', 'xml'], { default: undefined }),
    ),
    grok_pattern: t.Optional(t.String()),
    quote: t.Optional(t.String()),
    should_trim_fields: t.Optional(t.Boolean()),
    should_parse_recursively: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timestamp_field: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    timestamp_format: t.Optional(t.String()),
  }),
  textStructureFindMessageStructureBody: t.Object({
    messages: t.Array(t.String(), { description: 'The list of messages you want to analyze.' }),
  }),
  textStructureFindMessageStructureResponse200: t.Object({
    charset: t.String(),
    ecs_compatibility: t.Optional(TextStructureTypesEcsCompatibilityTypeSchema),
    field_stats: t.Record(t.String(), TextStructureTypesFieldStatSchema),
    format: TextStructureTypesFormatTypeSchema,
    grok_pattern: t.Optional(TypesGrokPatternSchema),
    java_timestamp_formats: t.Optional(t.Array(t.String())),
    joda_timestamp_formats: t.Optional(t.Array(t.String())),
    ingest_pipeline: IngestTypesPipelineConfigSchema,
    mappings: TypesMappingTypeMappingSchema,
    multiline_start_pattern: t.Optional(t.String()),
    need_client_timezone: t.Boolean(),
    num_lines_analyzed: t.Number(),
    num_messages_analyzed: t.Number(),
    sample_start: t.String(),
    timestamp_field: t.Optional(TypesFieldSchema),
  }),
  textStructureFindMessageStructure1Query: t.Object({
    column_names: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    delimiter: t.Optional(t.String()),
    ecs_compatibility: t.Optional(t.UnionEnum(['disabled', 'v1'], { default: undefined })),
    explain: t.Optional(t.Boolean({ default: false })),
    format: t.Optional(
      t.UnionEnum(['delimited', 'ndjson', 'semi_structured_text', 'xml'], { default: undefined }),
    ),
    grok_pattern: t.Optional(t.String()),
    quote: t.Optional(t.String()),
    should_trim_fields: t.Optional(t.Boolean()),
    should_parse_recursively: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timestamp_field: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    timestamp_format: t.Optional(t.String()),
  }),
  textStructureFindMessageStructure1Body: t.Object({
    messages: t.Array(t.String(), { description: 'The list of messages you want to analyze.' }),
  }),
  textStructureFindMessageStructure1Response200: t.Object({
    charset: t.String(),
    ecs_compatibility: t.Optional(TextStructureTypesEcsCompatibilityTypeSchema),
    field_stats: t.Record(t.String(), TextStructureTypesFieldStatSchema),
    format: TextStructureTypesFormatTypeSchema,
    grok_pattern: t.Optional(TypesGrokPatternSchema),
    java_timestamp_formats: t.Optional(t.Array(t.String())),
    joda_timestamp_formats: t.Optional(t.Array(t.String())),
    ingest_pipeline: IngestTypesPipelineConfigSchema,
    mappings: TypesMappingTypeMappingSchema,
    multiline_start_pattern: t.Optional(t.String()),
    need_client_timezone: t.Boolean(),
    num_lines_analyzed: t.Number(),
    num_messages_analyzed: t.Number(),
    sample_start: t.String(),
    timestamp_field: t.Optional(TypesFieldSchema),
  }),
  textStructureFindStructureQuery: t.Object({
    charset: t.Optional(t.String()),
    column_names: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    delimiter: t.Optional(t.String()),
    ecs_compatibility: t.Optional(t.String({ default: 'disabled' })),
    explain: t.Optional(t.Boolean({ default: false })),
    format: t.Optional(
      t.UnionEnum(['ndjson', 'xml', 'delimited', 'semi_structured_text'], { default: undefined }),
    ),
    grok_pattern: t.Optional(t.String()),
    has_header_row: t.Optional(t.Boolean()),
    line_merge_size_limit: t.Optional(t.Number()),
    lines_to_sample: t.Optional(t.Number()),
    quote: t.Optional(t.String()),
    should_trim_fields: t.Optional(t.Boolean()),
    should_parse_recursively: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timestamp_field: t.Optional(
      t.String({
        description:
          "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
      }),
    ),
    timestamp_format: t.Optional(t.String()),
  }),
  textStructureFindStructureBody: t.Array(t.Object({})),
  textStructureFindStructureResponse200: t.Object({
    charset: t.String({ description: 'The character encoding used to parse the text.' }),
    has_header_row: t.Optional(t.Boolean()),
    has_byte_order_marker: t.Boolean({
      description:
        'For UTF character encodings, it indicates whether the text begins with a byte order marker.',
    }),
    format: t.String({
      description: 'Valid values include `ndjson`, `xml`, `delimited`, and `semi_structured_text`.',
    }),
    field_stats: t.Record(t.String(), TextStructureTypesFieldStatSchema, {
      description:
        'The most common values of each field, plus basic numeric statistics for the numeric `page_count` field.\nThis information may provide clues that the data needs to be cleaned or transformed prior to use by other Elastic Stack functionality.',
    }),
    sample_start: t.String({
      description:
        'The first two messages in the text verbatim.\nThis may help diagnose parse errors or accidental uploads of the wrong text.',
    }),
    num_messages_analyzed: t.Number({
      description:
        'The number of distinct messages the lines contained.\nFor NDJSON, this value is the same as `num_lines_analyzed`.\nFor other text formats, messages can span several lines.',
    }),
    mappings: TypesMappingTypeMappingSchema,
    quote: t.Optional(t.String()),
    delimiter: t.Optional(t.String()),
    need_client_timezone: t.Boolean({
      description:
        'If a timestamp format is detected that does not include a timezone, `need_client_timezone` is `true`.\nThe server that parses the text must therefore be told the correct timezone by the client.',
    }),
    num_lines_analyzed: t.Number({
      description: 'The number of lines of the text that were analyzed.',
    }),
    column_names: t.Optional(
      t.Array(t.String(), {
        description:
          'If `format` is `delimited`, the `column_names` field lists the column names in the order they appear in the sample.',
      }),
    ),
    explanation: t.Optional(t.Array(t.String())),
    grok_pattern: t.Optional(TypesGrokPatternSchema),
    multiline_start_pattern: t.Optional(t.String()),
    exclude_lines_pattern: t.Optional(t.String()),
    java_timestamp_formats: t.Optional(
      t.Array(t.String(), {
        description:
          'The Java time formats recognized in the time fields.\nElasticsearch mappings and ingest pipelines use this format.',
      }),
    ),
    joda_timestamp_formats: t.Optional(
      t.Array(t.String(), {
        description: 'Information that is used to tell Logstash how to parse timestamps.',
      }),
    ),
    timestamp_field: t.Optional(TypesFieldSchema),
    should_trim_fields: t.Optional(t.Boolean()),
    ingest_pipeline: IngestTypesPipelineConfigSchema,
  }),
  textStructureTestGrokPatternQuery: t.Object({
    ecs_compatibility: t.Optional(t.String({ default: 'disabled' })),
  }),
  textStructureTestGrokPatternBody: t.Object({
    grok_pattern: TypesGrokPatternSchema,
    text: t.Array(t.String(), { description: 'The lines of text to run the Grok pattern on.' }),
  }),
  textStructureTestGrokPatternResponse200: t.Object({
    matches: t.Array(TextStructureTestGrokPatternMatchedTextSchema),
  }),
  textStructureTestGrokPattern1Query: t.Object({
    ecs_compatibility: t.Optional(t.String({ default: 'disabled' })),
  }),
  textStructureTestGrokPattern1Body: t.Object({
    grok_pattern: TypesGrokPatternSchema,
    text: t.Array(t.String(), { description: 'The lines of text to run the Grok pattern on.' }),
  }),
  textStructureTestGrokPattern1Response200: t.Object({
    matches: t.Array(TextStructureTestGrokPatternMatchedTextSchema),
  }),
} as const

export type TextStructureModel = {
  [k in keyof typeof TextStructureModel]: UnwrapSchema<(typeof TextStructureModel)[k]>
}
