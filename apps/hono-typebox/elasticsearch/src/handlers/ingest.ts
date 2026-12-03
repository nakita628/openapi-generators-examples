import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesIndexNameSchema,
  TypesVersionNumberSchema,
  TypesNameSchema,
  TypesIdsSchema,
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
    tbValidator('param', Type.Object({ id: TypesIdsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/geoip/database/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator('json', Type.Object({ name: TypesNameSchema, maxmind: IngestTypesMaxmindSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/geoip/database/:id',
    tbValidator('param', Type.Object({ id: TypesIdsSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/ip_location/database/:id',
    tbValidator('param', Type.Object({ id: TypesIdsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/ip_location/database/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator('json', IngestTypesDatabaseConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/ip_location/database/:id',
    tbValidator('param', Type.Object({ id: TypesIdsSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        summary: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/pipeline/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        if_version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        _meta: Type.Optional(TypesMetadataSchema),
        description: Type.Optional(
          Type.String({ description: 'Description of the ingest pipeline.' }),
        ),
        on_failure: Type.Optional(
          Type.Array(IngestTypesProcessorContainerSchema, {
            description:
              "Processors to run immediately after a processor failure. Each processor supports a processor-level `on_failure` value. If a processor without an `on_failure` value fails, Elasticsearch uses this pipeline-level parameter as a fallback. The processors in this parameter run sequentially in the order specified. Elasticsearch will not attempt to run the pipeline's remaining processors.",
          }),
        ),
        processors: Type.Optional(
          Type.Array(IngestTypesProcessorContainerSchema, {
            description:
              'Processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
          }),
        ),
        version: Type.Optional(TypesVersionNumberSchema),
        deprecated: Type.Optional(
          Type.Boolean({
            description:
              'Marks this ingest pipeline as deprecated.\nWhen a deprecated ingest pipeline is referenced as the default or final pipeline when creating or updating a non-deprecated index template, Elasticsearch will emit a deprecation warning.',
            default: false,
          }),
        ),
        field_access_pattern: Type.Optional(
          Type.Intersect([IngestTypesFieldAccessPatternSchema], {
            default: 'classic',
            description:
              "Controls how processors in this pipeline should read and write data on a document's source.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/pipeline/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_ingest/geoip/stats', (c) => { throw new Error('Not implemented') })
  .get('/_ingest/geoip/database', (c) => { throw new Error('Not implemented') })
  .get('/_ingest/ip_location/database', (c) => { throw new Error('Not implemented') })
  .get(
    '/_ingest/pipeline',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        summary: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_ingest/processor/grok', (c) => { throw new Error('Not implemented') })
  .get(
    '/_ingest/pipeline/_simulate',
    tbValidator(
      'query',
      Type.Object({
        verbose: Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        docs: Type.Array(IngestTypesDocumentSchema, {
          description: 'Sample documents to test in the pipeline.',
        }),
        pipeline: Type.Optional(IngestTypesPipelineSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/pipeline/_simulate',
    tbValidator(
      'query',
      Type.Object({
        verbose: Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        docs: Type.Array(IngestTypesDocumentSchema, {
          description: 'Sample documents to test in the pipeline.',
        }),
        pipeline: Type.Optional(IngestTypesPipelineSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id/_simulate',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        verbose: Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        docs: Type.Array(IngestTypesDocumentSchema, {
          description: 'Sample documents to test in the pipeline.',
        }),
        pipeline: Type.Optional(IngestTypesPipelineSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/pipeline/:id/_simulate',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        verbose: Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        docs: Type.Array(IngestTypesDocumentSchema, {
          description: 'Sample documents to test in the pipeline.',
        }),
        pipeline: Type.Optional(IngestTypesPipelineSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/_simulate',
    tbValidator(
      'query',
      Type.Object({
        pipeline: Type.Optional(TypesPipelineNameSchema),
        merge_type: Type.Optional(
          Type.Intersect([SimulateIngestMergeTypeSchema], { default: 'index' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        docs: Type.Array(IngestTypesDocumentSchema, {
          description: 'Sample documents to test in the pipeline.',
        }),
        component_template_substitutions: Type.Optional(
          Type.Record(Type.String(), ClusterTypesComponentTemplateNodeSchema, {
            description:
              'A map of component template names to substitute component template definition objects.',
          }),
        ),
        index_template_substitutions: Type.Optional(
          Type.Record(Type.String(), IndicesTypesIndexTemplateSchema, {
            description:
              'A map of index template names to substitute index template definition objects.',
          }),
        ),
        mapping_addition: Type.Optional(TypesMappingTypeMappingSchema),
        pipeline_substitutions: Type.Optional(
          Type.Record(Type.String(), IngestTypesPipelineSchema, {
            description:
              'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/_simulate',
    tbValidator(
      'query',
      Type.Object({
        pipeline: Type.Optional(TypesPipelineNameSchema),
        merge_type: Type.Optional(
          Type.Intersect([SimulateIngestMergeTypeSchema], { default: 'index' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        docs: Type.Array(IngestTypesDocumentSchema, {
          description: 'Sample documents to test in the pipeline.',
        }),
        component_template_substitutions: Type.Optional(
          Type.Record(Type.String(), ClusterTypesComponentTemplateNodeSchema, {
            description:
              'A map of component template names to substitute component template definition objects.',
          }),
        ),
        index_template_substitutions: Type.Optional(
          Type.Record(Type.String(), IndicesTypesIndexTemplateSchema, {
            description:
              'A map of index template names to substitute index template definition objects.',
          }),
        ),
        mapping_addition: Type.Optional(TypesMappingTypeMappingSchema),
        pipeline_substitutions: Type.Optional(
          Type.Record(Type.String(), IngestTypesPipelineSchema, {
            description:
              'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/:index/_simulate',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        pipeline: Type.Optional(TypesPipelineNameSchema),
        merge_type: Type.Optional(
          Type.Intersect([SimulateIngestMergeTypeSchema], { default: 'index' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        docs: Type.Array(IngestTypesDocumentSchema, {
          description: 'Sample documents to test in the pipeline.',
        }),
        component_template_substitutions: Type.Optional(
          Type.Record(Type.String(), ClusterTypesComponentTemplateNodeSchema, {
            description:
              'A map of component template names to substitute component template definition objects.',
          }),
        ),
        index_template_substitutions: Type.Optional(
          Type.Record(Type.String(), IndicesTypesIndexTemplateSchema, {
            description:
              'A map of index template names to substitute index template definition objects.',
          }),
        ),
        mapping_addition: Type.Optional(TypesMappingTypeMappingSchema),
        pipeline_substitutions: Type.Optional(
          Type.Record(Type.String(), IngestTypesPipelineSchema, {
            description:
              'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/:index/_simulate',
    tbValidator('param', Type.Object({ index: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        pipeline: Type.Optional(TypesPipelineNameSchema),
        merge_type: Type.Optional(
          Type.Intersect([SimulateIngestMergeTypeSchema], { default: 'index' }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        docs: Type.Array(IngestTypesDocumentSchema, {
          description: 'Sample documents to test in the pipeline.',
        }),
        component_template_substitutions: Type.Optional(
          Type.Record(Type.String(), ClusterTypesComponentTemplateNodeSchema, {
            description:
              'A map of component template names to substitute component template definition objects.',
          }),
        ),
        index_template_substitutions: Type.Optional(
          Type.Record(Type.String(), IndicesTypesIndexTemplateSchema, {
            description:
              'A map of index template names to substitute index template definition objects.',
          }),
        ),
        mapping_addition: Type.Optional(TypesMappingTypeMappingSchema),
        pipeline_substitutions: Type.Optional(
          Type.Record(Type.String(), IngestTypesPipelineSchema, {
            description:
              'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
