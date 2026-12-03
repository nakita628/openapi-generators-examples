import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            TypesIdSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesIdSchema)),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/geoip/database/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNameSchema.annotate({
            description: 'The provider-assigned name of the IP geolocation database to download.',
          }),
          maxmind: IngestTypesMaxmindSchema.annotate({
            description:
              'The configuration necessary to identify which IP geolocation provider to use to download the database, as well as any provider-specific configuration necessary for such downloading.\nAt present, the only supported provider is maxmind, and the maxmind provider requires that an account_id (string) is configured.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/geoip/database/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            TypesIdSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesIdSchema)),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/ip_location/database/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            TypesIdSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesIdSchema)),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/ip_location/database/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IngestTypesDatabaseConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/ip_location/database/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            TypesIdSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesIdSchema)),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          summary: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/pipeline/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
          if_version: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Optional metadata about the ingest pipeline. May have any contents. This map is not automatically generated by Elasticsearch.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the ingest pipeline.' }),
          ),
          on_failure: Schema.optionalKey(
            Schema.Array(IngestTypesProcessorContainerSchema).annotate({
              description:
                "Processors to run immediately after a processor failure. Each processor supports a processor-level `on_failure` value. If a processor without an `on_failure` value fails, Elasticsearch uses this pipeline-level parameter as a fallback. The processors in this parameter run sequentially in the order specified. Elasticsearch will not attempt to run the pipeline's remaining processors.",
            }),
          ),
          processors: Schema.optionalKey(
            Schema.Array(IngestTypesProcessorContainerSchema).annotate({
              description:
                'Processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
            }),
          ),
          version: Schema.optionalKey(
            TypesVersionNumberSchema.annotate({
              description:
                'Version number used by external systems to track ingest pipelines. This parameter is intended for external systems only. Elasticsearch does not use or validate pipeline version numbers.',
            }),
          ),
          deprecated: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Marks this ingest pipeline as deprecated.\nWhen a deprecated ingest pipeline is referenced as the default or final pipeline when creating or updating a non-deprecated index template, Elasticsearch will emit a deprecation warning.',
          }),
          field_access_pattern: IngestTypesFieldAccessPatternSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('classic')),
          ).annotate({
            description:
              "Controls how processors in this pipeline should read and write data on a document's source.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/pipeline/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          summary: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_ingest/processor/grok', (c) => { throw new Error('Not implemented') })
  .get(
    '/_ingest/pipeline/_simulate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verbose: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          pipeline: Schema.optionalKey(
            IngestTypesPipelineSchema.annotate({
              description:
                "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/pipeline/_simulate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verbose: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          pipeline: Schema.optionalKey(
            IngestTypesPipelineSchema.annotate({
              description:
                "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id/_simulate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verbose: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          pipeline: Schema.optionalKey(
            IngestTypesPipelineSchema.annotate({
              description:
                "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/pipeline/:id/_simulate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verbose: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          pipeline: Schema.optionalKey(
            IngestTypesPipelineSchema.annotate({
              description:
                "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/_simulate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pipeline: Schema.optionalKey(TypesPipelineNameSchema),
          merge_type: SimulateIngestMergeTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('index')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          component_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, ClusterTypesComponentTemplateNodeSchema).annotate({
              description:
                'A map of component template names to substitute component template definition objects.',
            }),
          ),
          index_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesIndexTemplateSchema).annotate({
              description:
                'A map of index template names to substitute index template definition objects.',
            }),
          ),
          mapping_addition: Schema.optionalKey(TypesMappingTypeMappingSchema),
          pipeline_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IngestTypesPipelineSchema).annotate({
              description:
                'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/_simulate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pipeline: Schema.optionalKey(TypesPipelineNameSchema),
          merge_type: SimulateIngestMergeTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('index')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          component_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, ClusterTypesComponentTemplateNodeSchema).annotate({
              description:
                'A map of component template names to substitute component template definition objects.',
            }),
          ),
          index_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesIndexTemplateSchema).annotate({
              description:
                'A map of index template names to substitute index template definition objects.',
            }),
          ),
          mapping_addition: Schema.optionalKey(TypesMappingTypeMappingSchema),
          pipeline_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IngestTypesPipelineSchema).annotate({
              description:
                'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/:index/_simulate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pipeline: Schema.optionalKey(TypesPipelineNameSchema),
          merge_type: SimulateIngestMergeTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('index')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          component_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, ClusterTypesComponentTemplateNodeSchema).annotate({
              description:
                'A map of component template names to substitute component template definition objects.',
            }),
          ),
          index_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesIndexTemplateSchema).annotate({
              description:
                'A map of index template names to substitute index template definition objects.',
            }),
          ),
          mapping_addition: Schema.optionalKey(TypesMappingTypeMappingSchema),
          pipeline_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IngestTypesPipelineSchema).annotate({
              description:
                'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/:index/_simulate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: TypesIndexNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pipeline: Schema.optionalKey(TypesPipelineNameSchema),
          merge_type: SimulateIngestMergeTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('index')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          component_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, ClusterTypesComponentTemplateNodeSchema).annotate({
              description:
                'A map of component template names to substitute component template definition objects.',
            }),
          ),
          index_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesIndexTemplateSchema).annotate({
              description:
                'A map of index template names to substitute index template definition objects.',
            }),
          ),
          mapping_addition: Schema.optionalKey(TypesMappingTypeMappingSchema),
          pipeline_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IngestTypesPipelineSchema).annotate({
              description:
                'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
