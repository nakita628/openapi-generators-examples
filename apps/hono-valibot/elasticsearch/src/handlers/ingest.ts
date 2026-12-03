import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        id: v.union([
          TypesIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/geoip/database/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          TypesNameSchema,
          v.description('The provider-assigned name of the IP geolocation database to download.'),
        ),
        maxmind: v.pipe(
          IngestTypesMaxmindSchema,
          v.description(
            'The configuration necessary to identify which IP geolocation provider to use to download the database, as well as any provider-specific configuration necessary for such downloading.\nAt present, the only supported provider is maxmind, and the maxmind provider requires that an account_id (string) is configured.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/geoip/database/:id',
    sValidator(
      'param',
      v.object({
        id: v.union([
          TypesIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/ip_location/database/:id',
    sValidator(
      'param',
      v.object({
        id: v.union([
          TypesIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/ip_location/database/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator('json', IngestTypesDatabaseConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/ip_location/database/:id',
    sValidator(
      'param',
      v.object({
        id: v.union([
          TypesIdSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        summary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/pipeline/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        if_version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        _meta: v.optional(
          v.pipe(
            TypesMetadataSchema,
            v.description(
              'Optional metadata about the ingest pipeline. May have any contents. This map is not automatically generated by Elasticsearch.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the ingest pipeline.')),
        ),
        on_failure: v.optional(
          v.pipe(
            v.array(IngestTypesProcessorContainerSchema),
            v.description(
              "Processors to run immediately after a processor failure. Each processor supports a processor-level `on_failure` value. If a processor without an `on_failure` value fails, Elasticsearch uses this pipeline-level parameter as a fallback. The processors in this parameter run sequentially in the order specified. Elasticsearch will not attempt to run the pipeline's remaining processors.",
            ),
          ),
        ),
        processors: v.optional(
          v.pipe(
            v.array(IngestTypesProcessorContainerSchema),
            v.description(
              'Processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            TypesVersionNumberSchema,
            v.description(
              'Version number used by external systems to track ingest pipelines. This parameter is intended for external systems only. Elasticsearch does not use or validate pipeline version numbers.',
            ),
          ),
        ),
        deprecated: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Marks this ingest pipeline as deprecated.\nWhen a deprecated ingest pipeline is referenced as the default or final pipeline when creating or updating a non-deprecated index template, Elasticsearch will emit a deprecation warning.',
          ),
        ),
        field_access_pattern: v.pipe(
          v.optional(IngestTypesFieldAccessPatternSchema, 'classic'),
          v.description(
            "Controls how processors in this pipeline should read and write data on a document's source.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/pipeline/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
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
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        summary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      v.object({
        verbose: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        docs: v.pipe(
          v.array(IngestTypesDocumentSchema),
          v.description('Sample documents to test in the pipeline.'),
        ),
        pipeline: v.optional(
          v.pipe(
            IngestTypesPipelineSchema,
            v.description(
              "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/pipeline/_simulate',
    sValidator(
      'query',
      v.object({
        verbose: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        docs: v.pipe(
          v.array(IngestTypesDocumentSchema),
          v.description('Sample documents to test in the pipeline.'),
        ),
        pipeline: v.optional(
          v.pipe(
            IngestTypesPipelineSchema,
            v.description(
              "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id/_simulate',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        verbose: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        docs: v.pipe(
          v.array(IngestTypesDocumentSchema),
          v.description('Sample documents to test in the pipeline.'),
        ),
        pipeline: v.optional(
          v.pipe(
            IngestTypesPipelineSchema,
            v.description(
              "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/pipeline/:id/_simulate',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        verbose: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        docs: v.pipe(
          v.array(IngestTypesDocumentSchema),
          v.description('Sample documents to test in the pipeline.'),
        ),
        pipeline: v.optional(
          v.pipe(
            IngestTypesPipelineSchema,
            v.description(
              "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/_simulate',
    sValidator(
      'query',
      v.object({
        pipeline: v.optional(TypesPipelineNameSchema),
        merge_type: v.optional(SimulateIngestMergeTypeSchema, 'index'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        docs: v.pipe(
          v.array(IngestTypesDocumentSchema),
          v.description('Sample documents to test in the pipeline.'),
        ),
        component_template_substitutions: v.optional(
          v.pipe(
            v.record(v.string(), ClusterTypesComponentTemplateNodeSchema),
            v.description(
              'A map of component template names to substitute component template definition objects.',
            ),
          ),
        ),
        index_template_substitutions: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesIndexTemplateSchema),
            v.description(
              'A map of index template names to substitute index template definition objects.',
            ),
          ),
        ),
        mapping_addition: v.optional(TypesMappingTypeMappingSchema),
        pipeline_substitutions: v.optional(
          v.pipe(
            v.record(v.string(), IngestTypesPipelineSchema),
            v.description(
              'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/_simulate',
    sValidator(
      'query',
      v.object({
        pipeline: v.optional(TypesPipelineNameSchema),
        merge_type: v.optional(SimulateIngestMergeTypeSchema, 'index'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        docs: v.pipe(
          v.array(IngestTypesDocumentSchema),
          v.description('Sample documents to test in the pipeline.'),
        ),
        component_template_substitutions: v.optional(
          v.pipe(
            v.record(v.string(), ClusterTypesComponentTemplateNodeSchema),
            v.description(
              'A map of component template names to substitute component template definition objects.',
            ),
          ),
        ),
        index_template_substitutions: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesIndexTemplateSchema),
            v.description(
              'A map of index template names to substitute index template definition objects.',
            ),
          ),
        ),
        mapping_addition: v.optional(TypesMappingTypeMappingSchema),
        pipeline_substitutions: v.optional(
          v.pipe(
            v.record(v.string(), IngestTypesPipelineSchema),
            v.description(
              'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/:index/_simulate',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        pipeline: v.optional(TypesPipelineNameSchema),
        merge_type: v.optional(SimulateIngestMergeTypeSchema, 'index'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        docs: v.pipe(
          v.array(IngestTypesDocumentSchema),
          v.description('Sample documents to test in the pipeline.'),
        ),
        component_template_substitutions: v.optional(
          v.pipe(
            v.record(v.string(), ClusterTypesComponentTemplateNodeSchema),
            v.description(
              'A map of component template names to substitute component template definition objects.',
            ),
          ),
        ),
        index_template_substitutions: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesIndexTemplateSchema),
            v.description(
              'A map of index template names to substitute index template definition objects.',
            ),
          ),
        ),
        mapping_addition: v.optional(TypesMappingTypeMappingSchema),
        pipeline_substitutions: v.optional(
          v.pipe(
            v.record(v.string(), IngestTypesPipelineSchema),
            v.description(
              'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/:index/_simulate',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'query',
      v.object({
        pipeline: v.optional(TypesPipelineNameSchema),
        merge_type: v.optional(SimulateIngestMergeTypeSchema, 'index'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        docs: v.pipe(
          v.array(IngestTypesDocumentSchema),
          v.description('Sample documents to test in the pipeline.'),
        ),
        component_template_substitutions: v.optional(
          v.pipe(
            v.record(v.string(), ClusterTypesComponentTemplateNodeSchema),
            v.description(
              'A map of component template names to substitute component template definition objects.',
            ),
          ),
        ),
        index_template_substitutions: v.optional(
          v.pipe(
            v.record(v.string(), IndicesTypesIndexTemplateSchema),
            v.description(
              'A map of index template names to substitute index template definition objects.',
            ),
          ),
        ),
        mapping_addition: v.optional(TypesMappingTypeMappingSchema),
        pipeline_substitutions: v.optional(
          v.pipe(
            v.record(v.string(), IngestTypesPipelineSchema),
            v.description(
              'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
