import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesFieldSchema,
  TypesMappingTypeMappingSchema,
  TypesGrokPatternSchema,
  TextStructureTypesEcsCompatibilityTypeSchema,
  TextStructureTypesFormatTypeSchema,
  TextStructureTypesFieldStatSchema,
  IngestTypesPipelineConfigSchema,
  TextStructureFindStructureFindStructureFormatSchema,
  TextStructureFindMessageStructure200Response,
  TextStructureTestGrokPattern200Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const textStructureHandler = new Hono()
  .get(
    '/_text_structure/find_field_structure',
    describeRoute({
      tags: ['text_structure'],
      summary: 'Find the structure of a text field',
      description:
        'Find the structure of a text field in an Elasticsearch index.\n\nThis API provides a starting point for extracting further information from log messages already ingested into Elasticsearch.\nFor example, if you have ingested data into a very simple index that has just `@timestamp` and message fields, you can use this API to see what common structure exists in the message field.\n\nThe response from the API contains:\n\n* Sample messages.\n* Statistics that reveal the most common values for all fields detected within the text and basic numeric statistics for numeric fields.\n* Information about the structure of the text, which is useful when you write ingest configurations to index it or similarly formatted text.\n* Appropriate mappings for an Elasticsearch index, which you could use to ingest the text.\n\nAll this information can be calculated by the structure finder with no guidance.\nHowever, you can optionally override some of the decisions about the text structure by specifying one or more query parameters.\n\nIf the structure finder produces unexpected results, specify the `explain` query parameter and an explanation will appear in the response.\nIt helps determine why the returned structure was chosen.\n\n## Required authorization\n\n* Cluster privileges: `monitor_text_structure`\n',
      operationId: 'text-structure-find-field-structure',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    charset: Type.String(),
                    ecs_compatibility: Type.Optional(TextStructureTypesEcsCompatibilityTypeSchema),
                    field_stats: Type.Record(Type.String(), TextStructureTypesFieldStatSchema),
                    format: TextStructureTypesFormatTypeSchema,
                    grok_pattern: Type.Optional(TypesGrokPatternSchema),
                    java_timestamp_formats: Type.Optional(Type.Array(Type.String())),
                    joda_timestamp_formats: Type.Optional(Type.Array(Type.String())),
                    ingest_pipeline: IngestTypesPipelineConfigSchema,
                    mappings: TypesMappingTypeMappingSchema,
                    multiline_start_pattern: Type.Optional(Type.String()),
                    need_client_timezone: Type.Boolean(),
                    num_lines_analyzed: Type.Number(),
                    num_messages_analyzed: Type.Number(),
                    sample_start: Type.String(),
                    timestamp_field: Type.Optional(TypesFieldSchema),
                  }),
                ),
              ),
              examples: {
                FindFieldStructureResponseExample1: {
                  description:
                    'A successful response from `GET _text_structure/find_field_structure?index=test-logs&field=message`.',
                  value:
                    '{\n  "num_lines_analyzed" : 22,\n  "num_messages_analyzed" : 22,\n  "sample_start" : "[2024-03-05T10:52:36,256][INFO ][o.a.l.u.VectorUtilPanamaProvider] [laptop] Java vector incubator API enabled; uses preferredBitSize=128\\n[2024-03-05T10:52:41,038][INFO ][o.e.p.PluginsService     ] [laptop] loaded module [repository-url]\\n",\n  "charset" : "UTF-8",\n  "format" : "semi_structured_text",\n  "multiline_start_pattern" : "^\\\\[\\\\b\\\\d{4}-\\\\d{2}-\\\\d{2}[T ]\\\\d{2}:\\\\d{2}",\n  "grok_pattern" : "\\\\[%{TIMESTAMP_ISO8601:timestamp}\\\\]\\\\[%{LOGLEVEL:loglevel} \\\\]\\\\[.*",\n  "ecs_compatibility" : "disabled",\n  "timestamp_field" : "timestamp",\n  "joda_timestamp_formats" : [\n    "ISO8601"\n  ],\n  "java_timestamp_formats" : [\n    "ISO8601"\n  ],\n  "need_client_timezone" : true,\n  "mappings" : {\n    "properties" : {\n      "@timestamp" : {\n        "type" : "date"\n      },\n      "loglevel" : {\n        "type" : "keyword"\n      },\n      "message" : {\n        "type" : "text"\n      }\n    }\n  },\n  "ingest_pipeline" : {\n    "description" : "Ingest pipeline created by text structure finder",\n    "processors" : [\n      {\n        "grok" : {\n          "field" : "message",\n          "patterns" : [\n            "\\\\[%{TIMESTAMP_ISO8601:timestamp}\\\\]\\\\[%{LOGLEVEL:loglevel} \\\\]\\\\[.*"\n          ],\n          "ecs_compatibility" : "disabled"\n        }\n      },\n      {\n        "date" : {\n          "field" : "timestamp",\n          "timezone" : "{{ event.timezone }}",\n          "formats" : [\n            "ISO8601"\n          ]\n        }\n      },\n      {\n        "remove" : {\n          "field" : "timestamp"\n        }\n      }\n    ]\n  },\n  "field_stats" : {\n    "loglevel" : {\n      "count" : 22,\n      "cardinality" : 1,\n      "top_hits" : [\n        {\n          "value" : "INFO",\n          "count" : 22\n        }\n      ]\n    },\n    "message" : {\n      "count" : 22,\n      "cardinality" : 22,\n      "top_hits" : [\n        {\n          "value" : "[2024-03-05T10:52:36,256][INFO ][o.a.l.u.VectorUtilPanamaProvider] [laptop] Java vector incubator API enabled; uses preferredBitSize=128",\n          "count" : 1\n        },\n        {\n          "value" : "[2024-03-05T10:52:41,038][INFO ][o.e.p.PluginsService     ] [laptop] loaded module [repository-url]",\n          "count" : 1\n        },\n        {\n          "value" : "[2024-03-05T10:52:41,042][INFO ][o.e.p.PluginsService     ] [laptop] loaded module [rest-root]",\n          "count" : 1\n        },\n        {\n          "value" : "[2024-03-05T10:52:41,043][INFO ][o.e.p.PluginsService     ] [laptop] loaded module [ingest-user-agent]",\n          "count" : 1\n        },\n        {\n          "value" : "[2024-03-05T10:52:41,043][INFO ][o.e.p.PluginsService     ] [laptop] loaded module [x-pack-core]",\n          "count" : 1\n        },\n        {\n          "value" : "[2024-03-05T10:52:41,043][INFO ][o.e.p.PluginsService     ] [laptop] loaded module [x-pack-redact]",\n          "count" : 1\n        },\n        {\n          "value" : "[2024-03-05T10:52:41,044][INFO ][o.e.p.PluginsService     ] [laptop] loaded module [lang-painless]]",\n          "count" : 1\n        },\n        {\n          "value" : "[2024-03-05T10:52:41,044][INFO ][o.e.p.PluginsService     ] [laptop] loaded module [repository-s3]",\n          "count" : 1\n        },\n        {\n          "value" : "[2024-03-05T10:52:41,044][INFO ][o.e.p.PluginsService     ] [laptop] loaded module [x-pack-analytics]",\n          "count" : 1\n        },\n        {\n          "value" : "[2024-03-05T10:52:41,044][INFO ][o.e.p.PluginsService     ] [laptop] loaded module [x-pack-autoscaling]",\n          "count" : 1\n        }\n      ]\n    },\n    "timestamp" : {\n      "count" : 22,\n      "cardinality" : 14,\n      "earliest" : "2024-03-05T10:52:36,256",\n      "latest" : "2024-03-05T10:52:49,199",\n      "top_hits" : [\n        {\n          "value" : "2024-03-05T10:52:41,044",\n          "count" : 6\n        },\n        {\n          "value" : "2024-03-05T10:52:41,043",\n          "count" : 3\n        },\n        {\n          "value" : "2024-03-05T10:52:41,059",\n          "count" : 2\n        },\n        {\n          "value" : "2024-03-05T10:52:36,256",\n          "count" : 1\n        },\n        {\n          "value" : "2024-03-05T10:52:41,038",\n          "count" : 1\n        },\n        {\n          "value" : "2024-03-05T10:52:41,042",\n          "count" : 1\n        },\n        {\n          "value" : "2024-03-05T10:52:43,291",\n          "count" : 1\n        },\n        {\n          "value" : "2024-03-05T10:52:46,098",\n          "count" : 1\n        },\n        {\n          "value" : "2024-03-05T10:52:47,227",\n          "count" : 1\n        },\n        {\n          "value" : "2024-03-05T10:52:47,259",\n          "count" : 1\n        }\n      ]\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          column_names: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          delimiter: Type.Optional(Type.String()),
          documents_to_sample: Type.Optional(
            Type.Intersect(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { default: 1000 },
            ),
          ),
          ecs_compatibility: Type.Optional(
            Type.Intersect([TextStructureTypesEcsCompatibilityTypeSchema], { default: 'disabled' }),
          ),
          explain: Type.Optional(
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
          field: TypesFieldSchema,
          format: Type.Optional(TextStructureTypesFormatTypeSchema),
          grok_pattern: Type.Optional(TypesGrokPatternSchema),
          index: TypesIndexNameSchema,
          quote: Type.Optional(Type.String()),
          should_trim_fields: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          should_parse_recursively: Type.Optional(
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
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '25s' })),
          timestamp_field: Type.Optional(TypesFieldSchema),
          timestamp_format: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_text_structure/find_message_structure',
    describeRoute({
      tags: ['text_structure'],
      summary: 'Find the structure of text messages',
      description:
        'Find the structure of a list of text messages.\nThe messages must contain data that is suitable to be ingested into Elasticsearch.\n\nThis API provides a starting point for ingesting data into Elasticsearch in a format that is suitable for subsequent use with other Elastic Stack functionality.\nUse this API rather than the find text structure API if your input text has already been split up into separate messages by some other process.\n\nThe response from the API contains:\n\n* Sample messages.\n* Statistics that reveal the most common values for all fields detected within the text and basic numeric statistics for numeric fields.\n* Information about the structure of the text, which is useful when you write ingest configurations to index it or similarly formatted text.\nAppropriate mappings for an Elasticsearch index, which you could use to ingest the text.\n\nAll this information can be calculated by the structure finder with no guidance.\nHowever, you can optionally override some of the decisions about the text structure by specifying one or more query parameters.\n\nIf the structure finder produces unexpected results, specify the `explain` query parameter and an explanation will appear in the response.\nIt helps determine why the returned structure was chosen.\n\n## Required authorization\n\n* Cluster privileges: `monitor_text_structure`\n',
      operationId: 'text-structure-find-message-structure',
      responses: { '200': TextStructureFindMessageStructure200Response },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          column_names: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          delimiter: Type.Optional(Type.String()),
          ecs_compatibility: Type.Optional(
            Type.Intersect([TextStructureTypesEcsCompatibilityTypeSchema], { default: 'disabled' }),
          ),
          explain: Type.Optional(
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
          format: Type.Optional(TextStructureTypesFormatTypeSchema),
          grok_pattern: Type.Optional(TypesGrokPatternSchema),
          quote: Type.Optional(Type.String()),
          should_trim_fields: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          should_parse_recursively: Type.Optional(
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
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '25s' })),
          timestamp_field: Type.Optional(TypesFieldSchema),
          timestamp_format: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          messages: Type.Array(Type.String(), {
            description: 'The list of messages you want to analyze.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/find_message_structure',
    describeRoute({
      tags: ['text_structure'],
      summary: 'Find the structure of text messages',
      description:
        'Find the structure of a list of text messages.\nThe messages must contain data that is suitable to be ingested into Elasticsearch.\n\nThis API provides a starting point for ingesting data into Elasticsearch in a format that is suitable for subsequent use with other Elastic Stack functionality.\nUse this API rather than the find text structure API if your input text has already been split up into separate messages by some other process.\n\nThe response from the API contains:\n\n* Sample messages.\n* Statistics that reveal the most common values for all fields detected within the text and basic numeric statistics for numeric fields.\n* Information about the structure of the text, which is useful when you write ingest configurations to index it or similarly formatted text.\nAppropriate mappings for an Elasticsearch index, which you could use to ingest the text.\n\nAll this information can be calculated by the structure finder with no guidance.\nHowever, you can optionally override some of the decisions about the text structure by specifying one or more query parameters.\n\nIf the structure finder produces unexpected results, specify the `explain` query parameter and an explanation will appear in the response.\nIt helps determine why the returned structure was chosen.\n\n## Required authorization\n\n* Cluster privileges: `monitor_text_structure`\n',
      operationId: 'text-structure-find-message-structure-1',
      responses: { '200': TextStructureFindMessageStructure200Response },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          column_names: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          delimiter: Type.Optional(Type.String()),
          ecs_compatibility: Type.Optional(
            Type.Intersect([TextStructureTypesEcsCompatibilityTypeSchema], { default: 'disabled' }),
          ),
          explain: Type.Optional(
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
          format: Type.Optional(TextStructureTypesFormatTypeSchema),
          grok_pattern: Type.Optional(TypesGrokPatternSchema),
          quote: Type.Optional(Type.String()),
          should_trim_fields: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          should_parse_recursively: Type.Optional(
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
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '25s' })),
          timestamp_field: Type.Optional(TypesFieldSchema),
          timestamp_format: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          messages: Type.Array(Type.String(), {
            description: 'The list of messages you want to analyze.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/find_structure',
    describeRoute({
      tags: ['text_structure'],
      summary: 'Find the structure of a text file',
      description:
        'The text file must contain data that is suitable to be ingested into Elasticsearch.\n\nThis API provides a starting point for ingesting data into Elasticsearch in a format that is suitable for subsequent use with other Elastic Stack functionality.\nUnlike other Elasticsearch endpoints, the data that is posted to this endpoint does not need to be UTF-8 encoded and in JSON format.\nIt must, however, be text; binary text formats are not currently supported.\nThe size is limited to the Elasticsearch HTTP receive buffer size, which defaults to 100 Mb.\n\nThe response from the API contains:\n\n* A couple of messages from the beginning of the text.\n* Statistics that reveal the most common values for all fields detected within the text and basic numeric statistics for numeric fields.\n* Information about the structure of the text, which is useful when you write ingest configurations to index it or similarly formatted text.\n* Appropriate mappings for an Elasticsearch index, which you could use to ingest the text.\n\nAll this information can be calculated by the structure finder with no guidance.\nHowever, you can optionally override some of the decisions about the text structure by specifying one or more query parameters.\n\n## Required authorization\n\n* Cluster privileges: `monitor_text_structure`\n',
      externalDocs: {
        description: 'About finding text structure API',
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/find-text-structure-examples',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/find-structure.html',
      },
      operationId: 'text-structure-find-structure',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    charset: Type.String({
                      description: 'The character encoding used to parse the text.',
                    }),
                    has_header_row: Type.Optional(Type.Boolean()),
                    has_byte_order_marker: Type.Boolean({
                      description:
                        'For UTF character encodings, it indicates whether the text begins with a byte order marker.',
                    }),
                    format: Type.String({
                      description:
                        'Valid values include `ndjson`, `xml`, `delimited`, and `semi_structured_text`.',
                    }),
                    field_stats: Type.Record(Type.String(), TextStructureTypesFieldStatSchema, {
                      description:
                        'The most common values of each field, plus basic numeric statistics for the numeric `page_count` field.\nThis information may provide clues that the data needs to be cleaned or transformed prior to use by other Elastic Stack functionality.',
                    }),
                    sample_start: Type.String({
                      description:
                        'The first two messages in the text verbatim.\nThis may help diagnose parse errors or accidental uploads of the wrong text.',
                    }),
                    num_messages_analyzed: Type.Number({
                      description:
                        'The number of distinct messages the lines contained.\nFor NDJSON, this value is the same as `num_lines_analyzed`.\nFor other text formats, messages can span several lines.',
                    }),
                    mappings: TypesMappingTypeMappingSchema,
                    quote: Type.Optional(Type.String()),
                    delimiter: Type.Optional(Type.String()),
                    need_client_timezone: Type.Boolean({
                      description:
                        'If a timestamp format is detected that does not include a timezone, `need_client_timezone` is `true`.\nThe server that parses the text must therefore be told the correct timezone by the client.',
                    }),
                    num_lines_analyzed: Type.Number({
                      description: 'The number of lines of the text that were analyzed.',
                    }),
                    column_names: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'If `format` is `delimited`, the `column_names` field lists the column names in the order they appear in the sample.',
                      }),
                    ),
                    explanation: Type.Optional(Type.Array(Type.String())),
                    grok_pattern: Type.Optional(TypesGrokPatternSchema),
                    multiline_start_pattern: Type.Optional(Type.String()),
                    exclude_lines_pattern: Type.Optional(Type.String()),
                    java_timestamp_formats: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'The Java time formats recognized in the time fields.\nElasticsearch mappings and ingest pipelines use this format.',
                      }),
                    ),
                    joda_timestamp_formats: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'Information that is used to tell Logstash how to parse timestamps.',
                      }),
                    ),
                    timestamp_field: Type.Optional(TypesFieldSchema),
                    should_trim_fields: Type.Optional(Type.Boolean()),
                    ingest_pipeline: IngestTypesPipelineConfigSchema,
                  }),
                ),
              ),
              examples: {
                FindStructureResponseExample1: {
                  description: 'A successful response from `POST _text_structure/find_structure`.',
                  value:
                    '{\n  "num_lines_analyzed" : 24,\n  "num_messages_analyzed" : 24,\n  "sample_start" : "{\\"name\\": \\"Leviathan Wakes\\", \\"author\\": \\"James S.A. Corey\\", \\"release_date\\": \\"2011-06-02\\", \\"page_count\\": 561}\\n{\\"name\\": \\"Hyperion\\", \\"author\\": \\"Dan Simmons\\", \\"release_date\\": \\"1989-05-26\\", \\"page_count\\": 482}\\n",\n  "charset" : "UTF-8",\n  "has_byte_order_marker" : false,\n  "format" : "ndjson",\n  "ecs_compatibility" : "disabled",\n  "timestamp_field" : "release_date",\n  "joda_timestamp_formats" : [\n    "ISO8601"\n  ],\n  "java_timestamp_formats" : [\n    "ISO8601"\n  ],\n  "need_client_timezone" : true,\n  "mappings" : {\n    "properties" : {\n      "@timestamp" : {\n        "type" : "date"\n      },\n      "author" : {\n        "type" : "keyword"\n      },\n      "name" : {\n        "type" : "keyword"\n      },\n      "page_count" : {\n        "type" : "long"\n      },\n      "release_date" : {\n        "type" : "date",\n        "format" : "iso8601"\n      }\n    }\n  },\n  "ingest_pipeline" : {\n    "description" : "Ingest pipeline created by text structure finder",\n    "processors" : [\n      {\n        "date" : {\n          "field" : "release_date",\n          "timezone" : "{{ event.timezone }}",\n          "formats" : [\n            "ISO8601"\n          ]\n        }\n      }\n    ]\n  },\n  "field_stats" : {\n    "author" : {\n      "count" : 24,\n      "cardinality" : 20,\n      "top_hits" : [\n        {\n          "value" : "Frank Herbert",\n          "count" : 4\n        },\n        {\n          "value" : "Robert A. Heinlein",\n          "count" : 2\n        },\n        {\n          "value" : "Alastair Reynolds",\n          "count" : 1\n        },\n        {\n          "value" : "Aldous Huxley",\n          "count" : 1\n        },\n        {\n          "value" : "Dan Simmons",\n          "count" : 1\n        },\n        {\n          "value" : "Douglas Adams",\n          "count" : 1\n        },\n        {\n          "value" : "George Orwell",\n          "count" : 1\n        },\n        {\n          "value" : "Iain M. Banks",\n          "count" : 1\n        },\n        {\n          "value" : "Isaac Asimov",\n          "count" : 1\n        },\n        {\n          "value" : "James S.A. Corey",\n          "count" : 1\n        }\n      ]\n    },\n    "name" : {\n      "count" : 24,\n      "cardinality" : 24,\n      "top_hits" : [\n        {\n          "value" : "1984",\n          "count" : 1\n        },\n        {\n          "value" : "A Fire Upon the Deep",\n          "count" : 1\n        },\n        {\n          "value" : "Brave New World",\n          "count" : 1\n        },\n        {\n          "value" : "Children of Dune",\n          "count" : 1\n        },\n        {\n          "value" : "Consider Phlebas",\n          "count" : 1\n        },\n        {\n          "value" : "Dune",\n          "count" : 1\n        },\n        {\n          "value" : "Dune Messiah",\n          "count" : 1\n        },\n        {\n          "value" : "Ender\'s Game",\n          "count" : 1\n        },\n        {\n          "value" : "Fahrenheit 451",\n          "count" : 1\n        },\n        {\n          "value" : "Foundation",\n          "count" : 1\n        }\n      ]\n    },\n    "page_count" : {\n      "count" : 24,\n      "cardinality" : 24,\n      "min_value" : 180,\n      "max_value" : 768,\n      "mean_value" : 387.0833333333333,\n      "median_value" : 329.5,\n      "top_hits" : [\n        {\n          "value" : 180,\n          "count" : 1\n        },\n        {\n          "value" : 208,\n          "count" : 1\n        },\n        {\n          "value" : 224,\n          "count" : 1\n        },\n        {\n          "value" : 227,\n          "count" : 1\n        },\n        {\n          "value" : 268,\n          "count" : 1\n        },\n        {\n          "value" : 271,\n          "count" : 1\n        },\n        {\n          "value" : 275,\n          "count" : 1\n        },\n        {\n          "value" : 288,\n          "count" : 1\n        },\n        {\n          "value" : 304,\n          "count" : 1\n        },\n        {\n          "value" : 311,\n          "count" : 1\n        }\n      ]\n    },\n    "release_date" : {\n      "count" : 24,\n      "cardinality" : 20,\n      "earliest" : "1932-06-01",\n      "latest" : "2011-06-02",\n      "top_hits" : [\n        {\n          "value" : "1985-06-01",\n          "count" : 3\n        },\n        {\n          "value" : "1969-06-01",\n          "count" : 2\n        },\n        {\n          "value" : "1992-06-01",\n          "count" : 2\n        },\n        {\n          "value" : "1932-06-01",\n          "count" : 1\n        },\n        {\n          "value" : "1951-06-01",\n          "count" : 1\n        },\n        {\n          "value" : "1953-10-15",\n          "count" : 1\n        },\n        {\n          "value" : "1959-12-01",\n          "count" : 1\n        },\n        {\n          "value" : "1965-06-01",\n          "count" : 1\n        },\n        {\n          "value" : "1966-04-01",\n          "count" : 1\n        },\n        {\n          "value" : "1969-10-15",\n          "count" : 1\n        }\n      ]\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          charset: Type.Optional(Type.String()),
          column_names: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          delimiter: Type.Optional(Type.String()),
          ecs_compatibility: Type.Optional(Type.String({ default: 'disabled' })),
          explain: Type.Optional(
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
          format: Type.Optional(TextStructureFindStructureFindStructureFormatSchema),
          grok_pattern: Type.Optional(TypesGrokPatternSchema),
          has_header_row: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          line_merge_size_limit: Type.Optional(
            Type.Intersect(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { default: 10000 },
            ),
          ),
          lines_to_sample: Type.Optional(
            Type.Intersect(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { default: 1000 },
            ),
          ),
          quote: Type.Optional(Type.String()),
          should_trim_fields: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          should_parse_recursively: Type.Optional(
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
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '25s' })),
          timestamp_field: Type.Optional(TypesFieldSchema),
          timestamp_format: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Array(Type.Object({})))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_text_structure/test_grok_pattern',
    describeRoute({
      tags: ['text_structure'],
      summary: 'Test a Grok pattern',
      description:
        'Test a Grok pattern on one or more lines of text.\nThe API indicates whether the lines match the pattern together with the offsets and lengths of the matched substrings.\n\n## Required authorization\n\n* Cluster privileges: `monitor_text_structure`\n',
      externalDocs: {
        description: 'Learn more about Grok patterns',
        url: 'https://www.elastic.co/docs/explore-analyze/scripting/grok',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/test-grok-pattern.html',
      },
      operationId: 'text-structure-test-grok-pattern',
      responses: { '200': TextStructureTestGrokPattern200Response },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ ecs_compatibility: Type.Optional(Type.String({ default: 'disabled' })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          grok_pattern: TypesGrokPatternSchema,
          text: Type.Array(Type.String(), {
            description: 'The lines of text to run the Grok pattern on.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/test_grok_pattern',
    describeRoute({
      tags: ['text_structure'],
      summary: 'Test a Grok pattern',
      description:
        'Test a Grok pattern on one or more lines of text.\nThe API indicates whether the lines match the pattern together with the offsets and lengths of the matched substrings.\n\n## Required authorization\n\n* Cluster privileges: `monitor_text_structure`\n',
      externalDocs: {
        description: 'Learn more about Grok patterns',
        url: 'https://www.elastic.co/docs/explore-analyze/scripting/grok',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/test-grok-pattern.html',
      },
      operationId: 'text-structure-test-grok-pattern-1',
      responses: { '200': TextStructureTestGrokPattern200Response },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ ecs_compatibility: Type.Optional(Type.String({ default: 'disabled' })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          grok_pattern: TypesGrokPatternSchema,
          text: Type.Array(Type.String(), {
            description: 'The lines of text to run the Grok pattern on.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
