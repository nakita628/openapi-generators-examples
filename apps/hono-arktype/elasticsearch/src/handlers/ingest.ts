import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TypesIdSchema,
  TypesDurationSchema,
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
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/geoip/database/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    sValidator(
      'json',
      type({
        name: TypesNameSchema.describe(
          'The provider-assigned name of the IP geolocation database to download.',
        ),
        maxmind: IngestTypesMaxmindSchema.describe(
          'The configuration necessary to identify which IP geolocation provider to use to download the database, as well as any provider-specific configuration necessary for such downloading.\nAt present, the only supported provider is maxmind, and the maxmind provider requires that an account_id (string) is configured.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/geoip/database/:id',
    sValidator(
      'param',
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/ip_location/database/:id',
    sValidator(
      'param',
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/ip_location/database/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    sValidator('json', IngestTypesDatabaseConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/ip_location/database/:id',
    sValidator(
      'param',
      type({
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'master_timeout?': TypesDurationSchema,
        'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/pipeline/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'if_version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        '_meta?': TypesMetadataSchema.describe(
          'Optional metadata about the ingest pipeline. May have any contents. This map is not automatically generated by Elasticsearch.',
        ),
        'description?': type('string').describe('Description of the ingest pipeline.'),
        'on_failure?': type(IngestTypesProcessorContainerSchema)
          .array()
          .describe(
            "Processors to run immediately after a processor failure. Each processor supports a processor-level `on_failure` value. If a processor without an `on_failure` value fails, Elasticsearch uses this pipeline-level parameter as a fallback. The processors in this parameter run sequentially in the order specified. Elasticsearch will not attempt to run the pipeline's remaining processors.",
          ),
        'processors?': type(IngestTypesProcessorContainerSchema)
          .array()
          .describe(
            'Processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
          ),
        'version?': TypesVersionNumberSchema.describe(
          'Version number used by external systems to track ingest pipelines. This parameter is intended for external systems only. Elasticsearch does not use or validate pipeline version numbers.',
        ),
        'deprecated?': type('boolean').describe(
          'Marks this ingest pipeline as deprecated.\nWhen a deprecated ingest pipeline is referenced as the default or final pipeline when creating or updating a non-deprecated index template, Elasticsearch will emit a deprecation warning.',
        ),
        'field_access_pattern?': IngestTypesFieldAccessPatternSchema.describe(
          "Controls how processors in this pipeline should read and write data on a document's source.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/pipeline/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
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
      type({
        'master_timeout?': TypesDurationSchema,
        'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_ingest/processor/grok', (c) => { throw new Error('Not implemented') })
  .get(
    '/_ingest/pipeline/_simulate',
    sValidator(
      'query',
      type({
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        docs: type(IngestTypesDocumentSchema)
          .array()
          .describe('Sample documents to test in the pipeline.'),
        'pipeline?': IngestTypesPipelineSchema.describe(
          "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/pipeline/_simulate',
    sValidator(
      'query',
      type({
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        docs: type(IngestTypesDocumentSchema)
          .array()
          .describe('Sample documents to test in the pipeline.'),
        'pipeline?': IngestTypesPipelineSchema.describe(
          "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id/_simulate',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        docs: type(IngestTypesDocumentSchema)
          .array()
          .describe('Sample documents to test in the pipeline.'),
        'pipeline?': IngestTypesPipelineSchema.describe(
          "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/pipeline/:id/_simulate',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        docs: type(IngestTypesDocumentSchema)
          .array()
          .describe('Sample documents to test in the pipeline.'),
        'pipeline?': IngestTypesPipelineSchema.describe(
          "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/_simulate',
    sValidator(
      'query',
      type({ 'pipeline?': TypesPipelineNameSchema, 'merge_type?': SimulateIngestMergeTypeSchema }),
    ),
    sValidator(
      'json',
      type({
        docs: type(IngestTypesDocumentSchema)
          .array()
          .describe('Sample documents to test in the pipeline.'),
        'component_template_substitutions?': type({
          '[string]': ClusterTypesComponentTemplateNodeSchema,
        }).describe(
          'A map of component template names to substitute component template definition objects.',
        ),
        'index_template_substitutions?': type({
          '[string]': IndicesTypesIndexTemplateSchema,
        }).describe(
          'A map of index template names to substitute index template definition objects.',
        ),
        'mapping_addition?': TypesMappingTypeMappingSchema,
        'pipeline_substitutions?': type({ '[string]': IngestTypesPipelineSchema }).describe(
          'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/_simulate',
    sValidator(
      'query',
      type({ 'pipeline?': TypesPipelineNameSchema, 'merge_type?': SimulateIngestMergeTypeSchema }),
    ),
    sValidator(
      'json',
      type({
        docs: type(IngestTypesDocumentSchema)
          .array()
          .describe('Sample documents to test in the pipeline.'),
        'component_template_substitutions?': type({
          '[string]': ClusterTypesComponentTemplateNodeSchema,
        }).describe(
          'A map of component template names to substitute component template definition objects.',
        ),
        'index_template_substitutions?': type({
          '[string]': IndicesTypesIndexTemplateSchema,
        }).describe(
          'A map of index template names to substitute index template definition objects.',
        ),
        'mapping_addition?': TypesMappingTypeMappingSchema,
        'pipeline_substitutions?': type({ '[string]': IngestTypesPipelineSchema }).describe(
          'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/:index/_simulate',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({ 'pipeline?': TypesPipelineNameSchema, 'merge_type?': SimulateIngestMergeTypeSchema }),
    ),
    sValidator(
      'json',
      type({
        docs: type(IngestTypesDocumentSchema)
          .array()
          .describe('Sample documents to test in the pipeline.'),
        'component_template_substitutions?': type({
          '[string]': ClusterTypesComponentTemplateNodeSchema,
        }).describe(
          'A map of component template names to substitute component template definition objects.',
        ),
        'index_template_substitutions?': type({
          '[string]': IndicesTypesIndexTemplateSchema,
        }).describe(
          'A map of index template names to substitute index template definition objects.',
        ),
        'mapping_addition?': TypesMappingTypeMappingSchema,
        'pipeline_substitutions?': type({ '[string]': IngestTypesPipelineSchema }).describe(
          'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/:index/_simulate',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      type({ 'pipeline?': TypesPipelineNameSchema, 'merge_type?': SimulateIngestMergeTypeSchema }),
    ),
    sValidator(
      'json',
      type({
        docs: type(IngestTypesDocumentSchema)
          .array()
          .describe('Sample documents to test in the pipeline.'),
        'component_template_substitutions?': type({
          '[string]': ClusterTypesComponentTemplateNodeSchema,
        }).describe(
          'A map of component template names to substitute component template definition objects.',
        ),
        'index_template_substitutions?': type({
          '[string]': IndicesTypesIndexTemplateSchema,
        }).describe(
          'A map of index template names to substitute index template definition objects.',
        ),
        'mapping_addition?': TypesMappingTypeMappingSchema,
        'pipeline_substitutions?': type({ '[string]': IngestTypesPipelineSchema }).describe(
          'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
