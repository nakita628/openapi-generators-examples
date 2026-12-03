import { t, type UnwrapSchema } from 'elysia'
import {
  TypesMetadataSchema,
  TypesNameSchema,
  TypesVersionNumberSchema,
  TypesMappingTypeMappingSchema,
  ClusterTypesComponentTemplateNodeSchema,
  IndicesTypesIndexTemplateSchema,
  IngestTypesDocumentSchema,
  IngestTypesFieldAccessPatternSchema,
  IngestTypesMaxmindSchema,
  IngestTypesPipelineSchema,
  IngestTypesProcessorContainerSchema,
  IngestTypesSimulateDocumentResultSchema,
  IngestGeoIpStatsGeoIpDownloadStatisticsSchema,
  IngestGeoIpStatsGeoIpNodeDatabasesSchema,
  IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema,
  IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema,
  SimulateIngestSimulateIngestDocumentResultSchema,
} from '../../components/schemas'

export const IngestModel = {
  ingestGetGeoipDatabase1Params: t.Object({ id: t.Union([t.String(), t.Array(t.String())]) }),
  ingestGetGeoipDatabase1Response200: t.Object({
    databases: t.Array(IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema),
  }),
  ingestPutGeoipDatabaseParams: t.Object({ id: t.String() }),
  ingestPutGeoipDatabaseQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ingestPutGeoipDatabaseBody: t.Object({
    name: TypesNameSchema,
    maxmind: IngestTypesMaxmindSchema,
  }),
  ingestDeleteGeoipDatabaseParams: t.Object({ id: t.Union([t.String(), t.Array(t.String())]) }),
  ingestDeleteGeoipDatabaseQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ingestGetIpLocationDatabase1Params: t.Object({ id: t.Union([t.String(), t.Array(t.String())]) }),
  ingestGetIpLocationDatabase1Response200: t.Object({
    databases: t.Array(IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema),
  }),
  ingestPutIpLocationDatabaseParams: t.Object({ id: t.String() }),
  ingestPutIpLocationDatabaseQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ingestDeleteIpLocationDatabaseParams: t.Object({
    id: t.Union([t.String(), t.Array(t.String())]),
  }),
  ingestDeleteIpLocationDatabaseQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ingestGetPipeline1Params: t.Object({ id: t.String() }),
  ingestGetPipeline1Query: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    summary: t.Optional(t.Boolean({ default: false })),
  }),
  ingestGetPipeline1Response200: t.Record(t.String(), IngestTypesPipelineSchema),
  ingestPutPipelineParams: t.Object({ id: t.String() }),
  ingestPutPipelineQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    if_version: t.Optional(t.Number()),
  }),
  ingestPutPipelineBody: t.Object({
    _meta: t.Optional(TypesMetadataSchema),
    description: t.Optional(t.String({ description: 'Description of the ingest pipeline.' })),
    on_failure: t.Optional(
      t.Array(IngestTypesProcessorContainerSchema, {
        description:
          "Processors to run immediately after a processor failure. Each processor supports a processor-level `on_failure` value. If a processor without an `on_failure` value fails, Elasticsearch uses this pipeline-level parameter as a fallback. The processors in this parameter run sequentially in the order specified. Elasticsearch will not attempt to run the pipeline's remaining processors.",
      }),
    ),
    processors: t.Optional(
      t.Array(IngestTypesProcessorContainerSchema, {
        description:
          'Processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
      }),
    ),
    version: t.Optional(TypesVersionNumberSchema),
    deprecated: t.Optional(
      t.Boolean({
        description:
          'Marks this ingest pipeline as deprecated.\nWhen a deprecated ingest pipeline is referenced as the default or final pipeline when creating or updating a non-deprecated index template, Elasticsearch will emit a deprecation warning.',
        default: false,
      }),
    ),
    field_access_pattern: t.Optional(IngestTypesFieldAccessPatternSchema),
  }),
  ingestDeletePipelineParams: t.Object({ id: t.String() }),
  ingestDeletePipelineQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ingestGeoIpStatsResponse200: t.Object({
    stats: IngestGeoIpStatsGeoIpDownloadStatisticsSchema,
    nodes: t.Record(t.String(), IngestGeoIpStatsGeoIpNodeDatabasesSchema, {
      description: 'Downloaded GeoIP2 databases for each node.',
    }),
  }),
  ingestGetGeoipDatabaseResponse200: t.Object({
    databases: t.Array(IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema),
  }),
  ingestGetIpLocationDatabaseResponse200: t.Object({
    databases: t.Array(IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema),
  }),
  ingestGetPipelineQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    summary: t.Optional(t.Boolean({ default: false })),
  }),
  ingestGetPipelineResponse200: t.Record(t.String(), IngestTypesPipelineSchema),
  ingestProcessorGrokResponse200: t.Object({ patterns: t.Record(t.String(), t.String()) }),
  ingestSimulateQuery: t.Object({ verbose: t.Optional(t.Boolean({ default: false })) }),
  ingestSimulateBody: t.Object({
    docs: t.Array(IngestTypesDocumentSchema, {
      description: 'Sample documents to test in the pipeline.',
    }),
    pipeline: t.Optional(IngestTypesPipelineSchema),
  }),
  ingestSimulateResponse200: t.Object({ docs: t.Array(IngestTypesSimulateDocumentResultSchema) }),
  ingestSimulate1Query: t.Object({ verbose: t.Optional(t.Boolean({ default: false })) }),
  ingestSimulate1Body: t.Object({
    docs: t.Array(IngestTypesDocumentSchema, {
      description: 'Sample documents to test in the pipeline.',
    }),
    pipeline: t.Optional(IngestTypesPipelineSchema),
  }),
  ingestSimulate1Response200: t.Object({ docs: t.Array(IngestTypesSimulateDocumentResultSchema) }),
  ingestSimulate2Params: t.Object({ id: t.String() }),
  ingestSimulate2Query: t.Object({ verbose: t.Optional(t.Boolean({ default: false })) }),
  ingestSimulate2Body: t.Object({
    docs: t.Array(IngestTypesDocumentSchema, {
      description: 'Sample documents to test in the pipeline.',
    }),
    pipeline: t.Optional(IngestTypesPipelineSchema),
  }),
  ingestSimulate2Response200: t.Object({ docs: t.Array(IngestTypesSimulateDocumentResultSchema) }),
  ingestSimulate3Params: t.Object({ id: t.String() }),
  ingestSimulate3Query: t.Object({ verbose: t.Optional(t.Boolean({ default: false })) }),
  ingestSimulate3Body: t.Object({
    docs: t.Array(IngestTypesDocumentSchema, {
      description: 'Sample documents to test in the pipeline.',
    }),
    pipeline: t.Optional(IngestTypesPipelineSchema),
  }),
  ingestSimulate3Response200: t.Object({ docs: t.Array(IngestTypesSimulateDocumentResultSchema) }),
  simulateIngestQuery: t.Object({
    pipeline: t.Optional(t.String()),
    merge_type: t.Optional(t.UnionEnum(['index', 'template'], { default: undefined })),
  }),
  simulateIngestBody: t.Object({
    docs: t.Array(IngestTypesDocumentSchema, {
      description: 'Sample documents to test in the pipeline.',
    }),
    component_template_substitutions: t.Optional(
      t.Record(t.String(), ClusterTypesComponentTemplateNodeSchema, {
        description:
          'A map of component template names to substitute component template definition objects.',
      }),
    ),
    index_template_substitutions: t.Optional(
      t.Record(t.String(), IndicesTypesIndexTemplateSchema, {
        description:
          'A map of index template names to substitute index template definition objects.',
      }),
    ),
    mapping_addition: t.Optional(TypesMappingTypeMappingSchema),
    pipeline_substitutions: t.Optional(
      t.Record(t.String(), IngestTypesPipelineSchema, {
        description:
          'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
      }),
    ),
  }),
  simulateIngestResponse200: t.Object({
    docs: t.Array(SimulateIngestSimulateIngestDocumentResultSchema),
  }),
  simulateIngest1Query: t.Object({
    pipeline: t.Optional(t.String()),
    merge_type: t.Optional(t.UnionEnum(['index', 'template'], { default: undefined })),
  }),
  simulateIngest1Body: t.Object({
    docs: t.Array(IngestTypesDocumentSchema, {
      description: 'Sample documents to test in the pipeline.',
    }),
    component_template_substitutions: t.Optional(
      t.Record(t.String(), ClusterTypesComponentTemplateNodeSchema, {
        description:
          'A map of component template names to substitute component template definition objects.',
      }),
    ),
    index_template_substitutions: t.Optional(
      t.Record(t.String(), IndicesTypesIndexTemplateSchema, {
        description:
          'A map of index template names to substitute index template definition objects.',
      }),
    ),
    mapping_addition: t.Optional(TypesMappingTypeMappingSchema),
    pipeline_substitutions: t.Optional(
      t.Record(t.String(), IngestTypesPipelineSchema, {
        description:
          'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
      }),
    ),
  }),
  simulateIngest1Response200: t.Object({
    docs: t.Array(SimulateIngestSimulateIngestDocumentResultSchema),
  }),
  simulateIngest2Params: t.Object({ index: t.String() }),
  simulateIngest2Query: t.Object({
    pipeline: t.Optional(t.String()),
    merge_type: t.Optional(t.UnionEnum(['index', 'template'], { default: undefined })),
  }),
  simulateIngest2Body: t.Object({
    docs: t.Array(IngestTypesDocumentSchema, {
      description: 'Sample documents to test in the pipeline.',
    }),
    component_template_substitutions: t.Optional(
      t.Record(t.String(), ClusterTypesComponentTemplateNodeSchema, {
        description:
          'A map of component template names to substitute component template definition objects.',
      }),
    ),
    index_template_substitutions: t.Optional(
      t.Record(t.String(), IndicesTypesIndexTemplateSchema, {
        description:
          'A map of index template names to substitute index template definition objects.',
      }),
    ),
    mapping_addition: t.Optional(TypesMappingTypeMappingSchema),
    pipeline_substitutions: t.Optional(
      t.Record(t.String(), IngestTypesPipelineSchema, {
        description:
          'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
      }),
    ),
  }),
  simulateIngest2Response200: t.Object({
    docs: t.Array(SimulateIngestSimulateIngestDocumentResultSchema),
  }),
  simulateIngest3Params: t.Object({ index: t.String() }),
  simulateIngest3Query: t.Object({
    pipeline: t.Optional(t.String()),
    merge_type: t.Optional(t.UnionEnum(['index', 'template'], { default: undefined })),
  }),
  simulateIngest3Body: t.Object({
    docs: t.Array(IngestTypesDocumentSchema, {
      description: 'Sample documents to test in the pipeline.',
    }),
    component_template_substitutions: t.Optional(
      t.Record(t.String(), ClusterTypesComponentTemplateNodeSchema, {
        description:
          'A map of component template names to substitute component template definition objects.',
      }),
    ),
    index_template_substitutions: t.Optional(
      t.Record(t.String(), IndicesTypesIndexTemplateSchema, {
        description:
          'A map of index template names to substitute index template definition objects.',
      }),
    ),
    mapping_addition: t.Optional(TypesMappingTypeMappingSchema),
    pipeline_substitutions: t.Optional(
      t.Record(t.String(), IngestTypesPipelineSchema, {
        description:
          'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
      }),
    ),
  }),
  simulateIngest3Response200: t.Object({
    docs: t.Array(SimulateIngestSimulateIngestDocumentResultSchema),
  }),
} as const

export type IngestModel = { [k in keyof typeof IngestModel]: UnwrapSchema<(typeof IngestModel)[k]> }
