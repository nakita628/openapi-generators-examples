import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesIdSchema,
  TypesMetadataSchema,
  TypesIndexNameSchema,
  TypesVersionNumberSchema,
  TypesNameSchema,
  TypesPipelineNameSchema,
  TypesMappingTypeMappingSchema,
  IndicesTypesIndexTemplateSchema,
  IngestTypesDatabaseConfigurationSchema,
  IngestTypesMaxmindSchema,
  IngestTypesPipelineSchema,
  IngestTypesProcessorContainerSchema,
  IngestTypesFieldAccessPatternSchema,
  IngestTypesDocumentSchema,
  SimulateIngestMergeTypeSchema,
  ClusterTypesComponentTemplateNodeSchema,
} from '../components'

export const ingestHandler = new Hono()
  .get(
    '/_ingest/geoip/database/:id',
    sValidator(
      'param',
      z.object({
        id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/geoip/database/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: TypesNameSchema.meta({
          description: 'The provider-assigned name of the IP geolocation database to download.',
        }),
        maxmind: IngestTypesMaxmindSchema.meta({
          description:
            'The configuration necessary to identify which IP geolocation provider to use to download the database, as well as any provider-specific configuration necessary for such downloading.\nAt present, the only supported provider is maxmind, and the maxmind provider requires that an account_id (string) is configured.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/geoip/database/:id',
    sValidator(
      'param',
      z.object({
        id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/ip_location/database/:id',
    sValidator(
      'param',
      z.object({
        id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/ip_location/database/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    sValidator('json', IngestTypesDatabaseConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/ip_location/database/:id',
    sValidator(
      'param',
      z.object({
        id: z.union([
          TypesIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        summary: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/pipeline/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        if_version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        _meta: TypesMetadataSchema.meta({
          description:
            'Optional metadata about the ingest pipeline. May have any contents. This map is not automatically generated by Elasticsearch.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the ingest pipeline.' })
          .exactOptional(),
        on_failure: z
          .array(IngestTypesProcessorContainerSchema)
          .meta({
            description:
              "Processors to run immediately after a processor failure. Each processor supports a processor-level `on_failure` value. If a processor without an `on_failure` value fails, Elasticsearch uses this pipeline-level parameter as a fallback. The processors in this parameter run sequentially in the order specified. Elasticsearch will not attempt to run the pipeline's remaining processors.",
          })
          .exactOptional(),
        processors: z
          .array(IngestTypesProcessorContainerSchema)
          .meta({
            description:
              'Processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
          })
          .exactOptional(),
        version: TypesVersionNumberSchema.meta({
          description:
            'Version number used by external systems to track ingest pipelines. This parameter is intended for external systems only. Elasticsearch does not use or validate pipeline version numbers.',
        }).exactOptional(),
        deprecated: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Marks this ingest pipeline as deprecated.\nWhen a deprecated ingest pipeline is referenced as the default or final pipeline when creating or updating a non-deprecated index template, Elasticsearch will emit a deprecation warning.',
          })
          .exactOptional(),
        field_access_pattern: IngestTypesFieldAccessPatternSchema.default('classic')
          .meta({
            description:
              "Controls how processors in this pipeline should read and write data on a document's source.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/pipeline/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_ingest/geoip/stats', (c) => { throw new Error('Not implemented') })
  .get('/_ingest/geoip/database', (c) => { throw new Error('Not implemented') })
  .get('/_ingest/ip_location/database', (c) => { throw new Error('Not implemented') })
  .get(
    '/_ingest/pipeline',
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        summary: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_ingest/processor/grok', (c) => { throw new Error('Not implemented') })
  .get(
    '/_ingest/pipeline/_simulate',
    sValidator('query', z.object({ verbose: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(IngestTypesDocumentSchema)
          .meta({ description: 'Sample documents to test in the pipeline.' }),
        pipeline: IngestTypesPipelineSchema.meta({
          description:
            "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/pipeline/_simulate',
    sValidator('query', z.object({ verbose: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(IngestTypesDocumentSchema)
          .meta({ description: 'Sample documents to test in the pipeline.' }),
        pipeline: IngestTypesPipelineSchema.meta({
          description:
            "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id/_simulate',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator('query', z.object({ verbose: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(IngestTypesDocumentSchema)
          .meta({ description: 'Sample documents to test in the pipeline.' }),
        pipeline: IngestTypesPipelineSchema.meta({
          description:
            "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/pipeline/:id/_simulate',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator('query', z.object({ verbose: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(IngestTypesDocumentSchema)
          .meta({ description: 'Sample documents to test in the pipeline.' }),
        pipeline: IngestTypesPipelineSchema.meta({
          description:
            "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/_simulate',
    sValidator(
      'query',
      z.object({
        pipeline: TypesPipelineNameSchema.exactOptional(),
        merge_type: SimulateIngestMergeTypeSchema.default('index').exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(IngestTypesDocumentSchema)
          .meta({ description: 'Sample documents to test in the pipeline.' }),
        component_template_substitutions: z
          .record(z.string(), ClusterTypesComponentTemplateNodeSchema)
          .meta({
            description:
              'A map of component template names to substitute component template definition objects.',
          })
          .exactOptional(),
        index_template_substitutions: z
          .record(z.string(), IndicesTypesIndexTemplateSchema)
          .meta({
            description:
              'A map of index template names to substitute index template definition objects.',
          })
          .exactOptional(),
        mapping_addition: TypesMappingTypeMappingSchema.exactOptional(),
        pipeline_substitutions: z
          .record(z.string(), IngestTypesPipelineSchema)
          .meta({
            description:
              'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/_simulate',
    sValidator(
      'query',
      z.object({
        pipeline: TypesPipelineNameSchema.exactOptional(),
        merge_type: SimulateIngestMergeTypeSchema.default('index').exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(IngestTypesDocumentSchema)
          .meta({ description: 'Sample documents to test in the pipeline.' }),
        component_template_substitutions: z
          .record(z.string(), ClusterTypesComponentTemplateNodeSchema)
          .meta({
            description:
              'A map of component template names to substitute component template definition objects.',
          })
          .exactOptional(),
        index_template_substitutions: z
          .record(z.string(), IndicesTypesIndexTemplateSchema)
          .meta({
            description:
              'A map of index template names to substitute index template definition objects.',
          })
          .exactOptional(),
        mapping_addition: TypesMappingTypeMappingSchema.exactOptional(),
        pipeline_substitutions: z
          .record(z.string(), IngestTypesPipelineSchema)
          .meta({
            description:
              'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/:index/_simulate',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        pipeline: TypesPipelineNameSchema.exactOptional(),
        merge_type: SimulateIngestMergeTypeSchema.default('index').exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(IngestTypesDocumentSchema)
          .meta({ description: 'Sample documents to test in the pipeline.' }),
        component_template_substitutions: z
          .record(z.string(), ClusterTypesComponentTemplateNodeSchema)
          .meta({
            description:
              'A map of component template names to substitute component template definition objects.',
          })
          .exactOptional(),
        index_template_substitutions: z
          .record(z.string(), IndicesTypesIndexTemplateSchema)
          .meta({
            description:
              'A map of index template names to substitute index template definition objects.',
          })
          .exactOptional(),
        mapping_addition: TypesMappingTypeMappingSchema.exactOptional(),
        pipeline_substitutions: z
          .record(z.string(), IngestTypesPipelineSchema)
          .meta({
            description:
              'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/:index/_simulate',
    sValidator('param', z.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      z.object({
        pipeline: TypesPipelineNameSchema.exactOptional(),
        merge_type: SimulateIngestMergeTypeSchema.default('index').exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        docs: z
          .array(IngestTypesDocumentSchema)
          .meta({ description: 'Sample documents to test in the pipeline.' }),
        component_template_substitutions: z
          .record(z.string(), ClusterTypesComponentTemplateNodeSchema)
          .meta({
            description:
              'A map of component template names to substitute component template definition objects.',
          })
          .exactOptional(),
        index_template_substitutions: z
          .record(z.string(), IndicesTypesIndexTemplateSchema)
          .meta({
            description:
              'A map of index template names to substitute index template definition objects.',
          })
          .exactOptional(),
        mapping_addition: TypesMappingTypeMappingSchema.exactOptional(),
        pipeline_substitutions: z
          .record(z.string(), IngestTypesPipelineSchema)
          .meta({
            description:
              'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
