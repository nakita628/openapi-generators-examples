import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesIndexNameSchema,
  TypesVersionNumberSchema,
  TypesNameSchema,
  TypesPipelineNameSchema,
  TypesMappingTypeMappingSchema,
  IndicesTypesIndexTemplateSchema,
  IngestGeoIpStatsGeoIpDownloadStatisticsSchema,
  IngestGeoIpStatsGeoIpNodeDatabasesSchema,
  IngestTypesDatabaseConfigurationSchema,
  IngestTypesMaxmindSchema,
  IngestTypesPipelineSchema,
  IngestTypesProcessorContainerSchema,
  IngestTypesFieldAccessPatternSchema,
  IngestTypesDocumentSchema,
  SimulateIngestMergeTypeSchema,
  ClusterTypesComponentTemplateNodeSchema,
  IngestGetGeoipDatabase200Response,
  IngestGetIpLocationDatabase200Response,
  IngestGetPipeline200Response,
  IngestSimulate200Response,
  SimulateIngest200Response,
} from '../components'

export const ingestHandler = new Hono()
  .get(
    '/_ingest/geoip/database/:id',
    describeRoute({
      tags: ['ingest'],
      summary: 'Get GeoIP database configurations',
      description:
        'Get information about one or more IP geolocation database configurations.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'ingest-get-geoip-database-1',
      responses: { '200': IngestGetGeoipDatabase200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ingest'],
      summary: 'Create or update a GeoIP database configuration',
      description:
        'Refer to the create or update IP geolocation database configuration API.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'ingest-put-geoip-database',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: TypesIdSchema })),
    validator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    validator(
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
    describeRoute({
      tags: ['ingest'],
      summary: 'Delete GeoIP database configurations',
      description:
        'Delete one or more IP geolocation database configurations.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'ingest-delete-geoip-database',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator(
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
    validator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/ip_location/database/:id',
    describeRoute({
      tags: ['ingest'],
      summary: 'Get IP geolocation database configurations',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'ingest-get-ip-location-database-1',
      responses: { '200': IngestGetIpLocationDatabase200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['ingest'],
      summary: 'Create or update an IP geolocation database configuration',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'ingest-put-ip-location-database',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: TypesIdSchema })),
    validator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    validator('json', IngestTypesDatabaseConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/ip_location/database/:id',
    describeRoute({
      tags: ['ingest'],
      summary: 'Delete IP geolocation database configurations',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'ingest-delete-ip-location-database',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator(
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
    validator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id',
    describeRoute({
      tags: ['ingest'],
      summary: 'Get pipelines',
      description:
        'Get information about one or more ingest pipelines.\nThis API returns a local reference of the pipeline.\n\n## Required authorization\n\n* Cluster privileges: `read_pipeline`,`manage_ingest_pipelines`\n',
      externalDocs: {
        description: 'About ingest pipelines',
        url: 'https://www.elastic.co/docs/manage-data/ingest/transform-enrich/ingest-pipelines',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/get-pipeline-api.html',
      },
      operationId: 'ingest-get-pipeline-1',
      responses: { '200': IngestGetPipeline200Response },
    }),
    validator('param', type({ id: TypesIdSchema })),
    validator(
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
    describeRoute({
      tags: ['ingest'],
      summary: 'Create or update a pipeline',
      description:
        'Changes made using this API take effect immediately.\n\n## Required authorization\n\n* Cluster privileges: `manage_pipeline`,`manage_ingest_pipelines`\n',
      externalDocs: {
        description: 'About ingest pipelines',
        url: 'https://www.elastic.co/docs/manage-data/ingest/transform-enrich/ingest-pipelines',
      },
      operationId: 'ingest-put-pipeline',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['ingest'],
      summary: 'Delete pipelines',
      description:
        'Delete one or more ingest pipelines.\n\n## Required authorization\n\n* Cluster privileges: `manage_pipeline`,`manage_ingest_pipelines`\n',
      externalDocs: {
        description: 'About ingest pipelines',
        url: 'https://www.elastic.co/docs/manage-data/ingest/transform-enrich/ingest-pipelines',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/delete-pipeline-api.html',
      },
      operationId: 'ingest-delete-pipeline',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: TypesIdSchema })),
    validator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/geoip/stats',
    describeRoute({
      tags: ['ingest'],
      summary: 'Get GeoIP statistics',
      description:
        'Get download statistics for GeoIP2 databases that are used with the GeoIP processor.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      externalDocs: {
        description: 'More about the GeoIP processor',
        url: 'https://www.elastic.co/docs/reference/enrich-processor/geoip-processor',
      },
      operationId: 'ingest-geo-ip-stats',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  stats: IngestGeoIpStatsGeoIpDownloadStatisticsSchema.describe(
                    'Download statistics for all GeoIP2 databases.',
                  ),
                  nodes: type({ '[string]': IngestGeoIpStatsGeoIpNodeDatabasesSchema }).describe(
                    'Downloaded GeoIP2 databases for each node.',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/geoip/database',
    describeRoute({
      tags: ['ingest'],
      summary: 'Get GeoIP database configurations',
      description:
        'Get information about one or more IP geolocation database configurations.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'ingest-get-geoip-database',
      responses: { '200': IngestGetGeoipDatabase200Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/ip_location/database',
    describeRoute({
      tags: ['ingest'],
      summary: 'Get IP geolocation database configurations',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'ingest-get-ip-location-database',
      responses: { '200': IngestGetIpLocationDatabase200Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline',
    describeRoute({
      tags: ['ingest'],
      summary: 'Get pipelines',
      description:
        'Get information about one or more ingest pipelines.\nThis API returns a local reference of the pipeline.\n\n## Required authorization\n\n* Cluster privileges: `read_pipeline`,`manage_ingest_pipelines`\n',
      externalDocs: {
        description: 'About ingest pipelines',
        url: 'https://www.elastic.co/docs/manage-data/ingest/transform-enrich/ingest-pipelines',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/get-pipeline-api.html',
      },
      operationId: 'ingest-get-pipeline',
      responses: { '200': IngestGetPipeline200Response },
    }),
    validator(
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
  .get(
    '/_ingest/processor/grok',
    describeRoute({
      tags: ['ingest'],
      summary: 'Run a grok processor',
      description:
        'Extract structured fields out of a single text field within a document.\nYou must choose which field to extract matched fields from, as well as the grok pattern you expect will match.\nA grok pattern is like a regular expression that supports aliased expressions that can be reused.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'More about the Grok processor',
        url: 'https://www.elastic.co/docs/reference/enrich-processor/grok-processor',
      },
      operationId: 'ingest-processor-grok',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(type({ patterns: type({ '[string]': 'string' }) })),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/_simulate',
    describeRoute({
      tags: ['ingest'],
      summary: 'Simulate a pipeline',
      description:
        'Run an ingest pipeline against a set of provided documents.\nYou can either specify an existing pipeline to use with the provided documents or supply a pipeline definition in the body of the request.\n\n## Required authorization\n\n* Cluster privileges: `read_pipeline`\n',
      operationId: 'ingest-simulate',
      responses: { '200': IngestSimulate200Response },
    }),
    validator(
      'query',
      type({
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['ingest'],
      summary: 'Simulate a pipeline',
      description:
        'Run an ingest pipeline against a set of provided documents.\nYou can either specify an existing pipeline to use with the provided documents or supply a pipeline definition in the body of the request.\n\n## Required authorization\n\n* Cluster privileges: `read_pipeline`\n',
      operationId: 'ingest-simulate-1',
      responses: { '200': IngestSimulate200Response },
    }),
    validator(
      'query',
      type({
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['ingest'],
      summary: 'Simulate a pipeline',
      description:
        'Run an ingest pipeline against a set of provided documents.\nYou can either specify an existing pipeline to use with the provided documents or supply a pipeline definition in the body of the request.\n\n## Required authorization\n\n* Cluster privileges: `read_pipeline`\n',
      operationId: 'ingest-simulate-2',
      responses: { '200': IngestSimulate200Response },
    }),
    validator('param', type({ id: TypesIdSchema })),
    validator(
      'query',
      type({
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['ingest'],
      summary: 'Simulate a pipeline',
      description:
        'Run an ingest pipeline against a set of provided documents.\nYou can either specify an existing pipeline to use with the provided documents or supply a pipeline definition in the body of the request.\n\n## Required authorization\n\n* Cluster privileges: `read_pipeline`\n',
      operationId: 'ingest-simulate-3',
      responses: { '200': IngestSimulate200Response },
    }),
    validator('param', type({ id: TypesIdSchema })),
    validator(
      'query',
      type({
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['ingest'],
      summary: 'Simulate data ingestion',
      description:
        "Run ingest pipelines against a set of provided documents, optionally with substitute pipeline definitions, to simulate ingesting data into an index.\n\nThis API is meant to be used for troubleshooting or pipeline development, as it does not actually index any data into Elasticsearch.\n\nThe API runs the default and final pipeline for that index against a set of documents provided in the body of the request.\nIf a pipeline contains a reroute processor, it follows that reroute processor to the new index, running that index's pipelines as well the same way that a non-simulated ingest would.\nNo data is indexed into Elasticsearch.\nInstead, the transformed document is returned, along with the list of pipelines that have been run and the name of the index where the document would have been indexed if this were not a simulation.\nThe transformed document is validated against the mappings that would apply to this index, and any validation error is reported in the result.\n\nThis API differs from the simulate pipeline API in that you specify a single pipeline for that API, and it runs only that one pipeline.\nThe simulate pipeline API is more useful for developing a single pipeline, while the simulate ingest API is more useful for troubleshooting the interaction of the various pipelines that get applied when ingesting into an index.\n\nBy default, the pipeline definitions that are currently in the system are used.\nHowever, you can supply substitute pipeline definitions in the body of the request.\nThese will be used in place of the pipeline definitions that are already in the system. This can be used to replace existing pipeline definitions or to create new ones. The pipeline substitutions are used only within this request.\n\n## Required authorization\n\n* Index privileges: `index`\n",
      operationId: 'simulate-ingest',
      responses: { '200': SimulateIngest200Response },
    }),
    validator(
      'query',
      type({ 'pipeline?': TypesPipelineNameSchema, 'merge_type?': SimulateIngestMergeTypeSchema }),
    ),
    validator(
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
    describeRoute({
      tags: ['ingest'],
      summary: 'Simulate data ingestion',
      description:
        "Run ingest pipelines against a set of provided documents, optionally with substitute pipeline definitions, to simulate ingesting data into an index.\n\nThis API is meant to be used for troubleshooting or pipeline development, as it does not actually index any data into Elasticsearch.\n\nThe API runs the default and final pipeline for that index against a set of documents provided in the body of the request.\nIf a pipeline contains a reroute processor, it follows that reroute processor to the new index, running that index's pipelines as well the same way that a non-simulated ingest would.\nNo data is indexed into Elasticsearch.\nInstead, the transformed document is returned, along with the list of pipelines that have been run and the name of the index where the document would have been indexed if this were not a simulation.\nThe transformed document is validated against the mappings that would apply to this index, and any validation error is reported in the result.\n\nThis API differs from the simulate pipeline API in that you specify a single pipeline for that API, and it runs only that one pipeline.\nThe simulate pipeline API is more useful for developing a single pipeline, while the simulate ingest API is more useful for troubleshooting the interaction of the various pipelines that get applied when ingesting into an index.\n\nBy default, the pipeline definitions that are currently in the system are used.\nHowever, you can supply substitute pipeline definitions in the body of the request.\nThese will be used in place of the pipeline definitions that are already in the system. This can be used to replace existing pipeline definitions or to create new ones. The pipeline substitutions are used only within this request.\n\n## Required authorization\n\n* Index privileges: `index`\n",
      operationId: 'simulate-ingest-1',
      responses: { '200': SimulateIngest200Response },
    }),
    validator(
      'query',
      type({ 'pipeline?': TypesPipelineNameSchema, 'merge_type?': SimulateIngestMergeTypeSchema }),
    ),
    validator(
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
    describeRoute({
      tags: ['ingest'],
      summary: 'Simulate data ingestion',
      description:
        "Run ingest pipelines against a set of provided documents, optionally with substitute pipeline definitions, to simulate ingesting data into an index.\n\nThis API is meant to be used for troubleshooting or pipeline development, as it does not actually index any data into Elasticsearch.\n\nThe API runs the default and final pipeline for that index against a set of documents provided in the body of the request.\nIf a pipeline contains a reroute processor, it follows that reroute processor to the new index, running that index's pipelines as well the same way that a non-simulated ingest would.\nNo data is indexed into Elasticsearch.\nInstead, the transformed document is returned, along with the list of pipelines that have been run and the name of the index where the document would have been indexed if this were not a simulation.\nThe transformed document is validated against the mappings that would apply to this index, and any validation error is reported in the result.\n\nThis API differs from the simulate pipeline API in that you specify a single pipeline for that API, and it runs only that one pipeline.\nThe simulate pipeline API is more useful for developing a single pipeline, while the simulate ingest API is more useful for troubleshooting the interaction of the various pipelines that get applied when ingesting into an index.\n\nBy default, the pipeline definitions that are currently in the system are used.\nHowever, you can supply substitute pipeline definitions in the body of the request.\nThese will be used in place of the pipeline definitions that are already in the system. This can be used to replace existing pipeline definitions or to create new ones. The pipeline substitutions are used only within this request.\n\n## Required authorization\n\n* Index privileges: `index`\n",
      operationId: 'simulate-ingest-2',
      responses: { '200': SimulateIngest200Response },
    }),
    validator('param', type({ index: TypesIndexNameSchema })),
    validator(
      'query',
      type({ 'pipeline?': TypesPipelineNameSchema, 'merge_type?': SimulateIngestMergeTypeSchema }),
    ),
    validator(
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
    describeRoute({
      tags: ['ingest'],
      summary: 'Simulate data ingestion',
      description:
        "Run ingest pipelines against a set of provided documents, optionally with substitute pipeline definitions, to simulate ingesting data into an index.\n\nThis API is meant to be used for troubleshooting or pipeline development, as it does not actually index any data into Elasticsearch.\n\nThe API runs the default and final pipeline for that index against a set of documents provided in the body of the request.\nIf a pipeline contains a reroute processor, it follows that reroute processor to the new index, running that index's pipelines as well the same way that a non-simulated ingest would.\nNo data is indexed into Elasticsearch.\nInstead, the transformed document is returned, along with the list of pipelines that have been run and the name of the index where the document would have been indexed if this were not a simulation.\nThe transformed document is validated against the mappings that would apply to this index, and any validation error is reported in the result.\n\nThis API differs from the simulate pipeline API in that you specify a single pipeline for that API, and it runs only that one pipeline.\nThe simulate pipeline API is more useful for developing a single pipeline, while the simulate ingest API is more useful for troubleshooting the interaction of the various pipelines that get applied when ingesting into an index.\n\nBy default, the pipeline definitions that are currently in the system are used.\nHowever, you can supply substitute pipeline definitions in the body of the request.\nThese will be used in place of the pipeline definitions that are already in the system. This can be used to replace existing pipeline definitions or to create new ones. The pipeline substitutions are used only within this request.\n\n## Required authorization\n\n* Index privileges: `index`\n",
      operationId: 'simulate-ingest-3',
      responses: { '200': SimulateIngest200Response },
    }),
    validator('param', type({ index: TypesIndexNameSchema })),
    validator(
      'query',
      type({ 'pipeline?': TypesPipelineNameSchema, 'merge_type?': SimulateIngestMergeTypeSchema }),
    ),
    validator(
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
