import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AlertOperatorSchema,
  ColumnSchema,
  GrafanaConfigParamsSchema,
  PanelSchema,
  PerformanceProfileParametersSchema,
  PerformanceTestConfigSchema,
  RangeMapSchema,
  SelectedGrafanaConfigSchema,
  ValueMapSchema,
  ApplicationFilesResponseWrapperResponse,
  GrafanaBoardsResponseWrapperResponse,
  GrafanaConfigResponseWrapperResponse,
  K8sConfigRespWrapperResponse,
  K8sContextsRespWrapperResponse,
  ListProvidersRespWrapperResponse,
  LoadTestPreferencesWrapperResponse,
  MesheryAdaptersRespWrapperResponse,
  MesheryApplicationResponseWrapperResponse,
  MesheryApplicationsResponseWrapperResponse,
  MesheryFilterResponseWrapperResponse,
  MesheryFiltersResponseWrapperResponse,
  MesheryPatternResponseWrapperResponse,
  MesheryPatternsResponseWrapperResponse,
  MesheryVersionRespWrapperResponse,
  NoContentWrapperResponse,
  PerfSingleResultRespWrapperResponse,
  PerformanceProfileResponseWrapperResponse,
  PerformanceProfilesResponseWrapperResponse,
  PerformanceResultsResponseWrapperResponse,
  PrometheusBoardImportRespWrapperResponse,
  PrometheusConfigResponseWrapperResponse,
  PrometheusStaticBoardRespWrapperResponse,
  SchedulesResponseWrapperResponse,
  SingleScheduleResponseWrapperResponse,
  SystemAdaptersRespWrapperResponse,
  UserLoadTestPrefsRespWrapperResponse,
  V1ServicesMapResponseWrapperResponse,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/application/',
    describeRoute({
      description: 'Returns requests for all Meshery Applications',
      operationId: 'idGetApplicationFileRequest',
      responses: { '200': MesheryApplicationsResponseWrapperResponse },
      summary: 'Handle GET request for Application Files',
      tags: ['ApplicationsAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/',
    describeRoute({
      description: 'Save attached Meshery Application File',
      operationId: 'idPostApplicationFileRequest',
      responses: { '200': MesheryApplicationResponseWrapperResponse },
      summary: 'Handle POST request for Application Files',
      tags: ['ApplicationsAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/deploy',
    describeRoute({
      description: 'Deploy an attached application file with the request',
      operationId: 'idPostDeployApplicationFile',
      responses: { '200': ApplicationFilesResponseWrapperResponse },
      summary: 'Handle POST request for Application File Deploy',
      tags: ['ApplicationsAPI'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'Upload Yaml/Yml File': Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/deploy',
    describeRoute({
      description: 'Delete a deployed application file with the request',
      operationId: 'idDeleteApplicationFile',
      responses: { '200': { description: '' } },
      summary: 'Handle DELETE request for Application File Deploy',
      tags: ['ApplicationsAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:id',
    describeRoute({
      description: 'Fetches the list of all applications saved by the current user',
      operationId: 'idGetMesheryApplication',
      responses: { '200': MesheryApplicationResponseWrapperResponse },
      summary: 'Handle GET request for Meshery Application with the given id',
      tags: ['ApplicationsAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:id',
    describeRoute({
      description: 'Deletes a meshery application file with ID: id',
      operationId: 'idDeleteMesheryApplicationFile',
      responses: { '200': NoContentWrapperResponse },
      summary: 'Handle Delete for a Meshery Application File',
      tags: ['ApplicationsAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/filter',
    describeRoute({
      description: 'Returns all the Meshery Filters saved by the current user',
      operationId: 'idGetFilterFile',
      responses: { '200': MesheryFiltersResponseWrapperResponse },
      summary: 'Handle GET request for all filters',
      tags: ['FiltersAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/filter',
    describeRoute({
      description: 'Used to save/update a Meshery Filter',
      operationId: 'idPostFilterFile',
      responses: { '200': MesheryFilterResponseWrapperResponse },
      summary: 'Handle POST requests for Meshery Filters',
      tags: ['FiltersAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/filter/file/:id',
    describeRoute({
      description: 'Returns the Meshery Filter file saved by the current user with the given id',
      operationId: 'idGetFilterFiles',
      responses: { '200': MesheryFilterResponseWrapperResponse },
      summary: 'Handle GET request for filter file with given id',
      tags: ['FiltersAPI'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/filter/:id',
    describeRoute({
      description: 'Fetches the Meshery Filter with the given id',
      operationId: 'idGetMesheryFilter',
      responses: { '200': MesheryFilterResponseWrapperResponse },
      summary: 'Handle GET request for a Meshery Filter',
      tags: ['FiltersAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/filter/:id',
    describeRoute({
      description: 'Deletes a meshery filter with ID: id',
      operationId: 'idDeleteMesheryFilter',
      responses: { '200': NoContentWrapperResponse },
      summary: 'Handle Delete for a Meshery Filter',
      tags: ['FiltersAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oam/:type',
    describeRoute({
      description:
        'Getting list of workloads/traits/scopes\n\n{type} being of either trait, scope, workload; registration of adapter capabilities.',
      operationId: 'idGETOAMMesheryPattern',
      responses: { '200': { description: '' } },
      summary: 'Handles the get requests for the OAM objects',
      tags: ['PatternsAPI'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oam/:type',
    describeRoute({
      description:
        'Adding a workload/trait/scope\n\n{type} being of either trait, scope, workload; registration of adapter capabilities.',
      operationId: 'idPOSTOAMMesheryPattern',
      responses: { '200': { description: '' } },
      summary: 'Handles registering OMA objects',
      tags: ['PatternsAPI'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pattern',
    describeRoute({
      description:
        'Returns the list of all the patterns saved by the current user\nThis will return all the patterns with their details',
      operationId: 'idGetPatternFiles',
      responses: { '200': MesheryPatternsResponseWrapperResponse },
      summary: 'Handle GET request for patterns',
      tags: ['PatternsAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pattern',
    describeRoute({
      description: 'Edit/update a meshery pattern',
      operationId: 'idPostPatternFile',
      responses: { '200': MesheryPatternResponseWrapperResponse },
      summary: 'Handle POST requests for patterns',
      tags: ['PatternsAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pattern/deploy',
    describeRoute({
      description: 'Deploy an attached pattern with the request',
      operationId: 'idPostDeployPattern',
      responses: { '200': { description: '' } },
      summary: 'Handle POST request for Pattern Deploy',
      tags: ['PatternsAPI'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'Upload Yaml/Yml File': Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pattern/deploy',
    describeRoute({
      description: 'Delete a deployed pattern with the request',
      operationId: 'idDeleteDeployPattern',
      responses: { '200': { description: '' } },
      summary: 'Handle DELETE request for Pattern Deploy',
      tags: ['PatternsAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pattern/:id',
    describeRoute({
      description: 'Fetches the pattern with the given id',
      operationId: 'idGetMesheryPattern',
      responses: { '200': MesheryPatternResponseWrapperResponse },
      summary: 'Handle GET for a Meshery Pattern',
      tags: ['PatternsAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pattern/:id',
    describeRoute({
      description: 'Deletes a meshery pattern with ID: id',
      operationId: 'idDeleteMesheryPattern',
      responses: { '200': NoContentWrapperResponse },
      summary: 'Handle Delete for a Meshery Pattern',
      tags: ['PatternsAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf/profile',
    describeRoute({
      description: 'Runs the load test with the given parameters',
      operationId: 'idRunPerfTest',
      responses: { '200': { description: '' } },
      summary: 'Handle GET request to run a test',
      tags: ['PerfAPI'],
    }),
    validator('json', Schema.toStandardSchemaV1(PerformanceTestConfigSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clients: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    body: Schema.optionalKey(Schema.String),
                    connections: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    content_type: Schema.optionalKey(Schema.String),
                    cookies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    endpoint_urls: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ),
                    ),
                    headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    internal: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                    load_generator: Schema.optionalKey(Schema.String),
                    protocol: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    rps: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'Single or distributed load generators' }),
          ),
          duration: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Length of time the endpoint will be under load',
            }),
          ),
          id: Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          name: Schema.optionalKey(Schema.String),
          smp_version: Schema.optionalKey(Schema.String.annotate({ description: 'Spec version' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf/profile/result',
    describeRoute({
      description: 'Returns pages of all the perf results from Remote Provider',
      operationId: 'idGetAllPerfResults',
      responses: { '200': PerformanceResultsResponseWrapperResponse },
      summary: 'Handles GET requests for perf results',
      tags: ['PerfAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf/profile/result/:id',
    describeRoute({
      description: 'Returns an individual result from provider',
      operationId: 'idGetSinglePerfResult',
      responses: { '200': PerfSingleResultRespWrapperResponse },
      summary: 'Handles GET requests for perf result',
      tags: ['PerfAPI'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/provider',
    describeRoute({
      description: 'Update the choice of provider in system',
      operationId: 'idChoiceProvider',
      responses: { '200': { description: '' } },
      summary: 'Handle GET request for the choice of provider',
      tags: ['ProvidersAPI'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/provider/capabilities',
    describeRoute({
      description: 'Returns the capabilities.json for the provider',
      operationId: 'idGetProviderCapabilities',
      responses: { '200': { description: '' } },
      summary: 'Handle GET requests for Provider',
      tags: ['ProvidersAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/provider/extension',
    describeRoute({
      description: 'handles the requests to serve react components from the provider package',
      operationId: 'idReactComponents',
      responses: { '200': { description: '' } },
      summary: 'Handle GET request for React Components',
      tags: ['ProvidersAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/providers',
    describeRoute({
      description: 'Returns the available list of providers',
      operationId: 'idGetProvidersList',
      responses: { '200': ListProvidersRespWrapperResponse },
      summary: 'Handle GET request for list of providers',
      tags: ['ProvidersAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/adapter/manage',
    describeRoute({
      description: 'Used to persist adapter config',
      operationId: 'idPostAdapterConfig',
      responses: { '200': MesheryAdaptersRespWrapperResponse },
      summary: 'Handle POST requests to persist adapter config',
      tags: ['SystemAPI'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    validator('form', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/system/adapter/manage',
    describeRoute({
      description: 'Used to delete adapter configuration',
      operationId: 'idDeleteAdapterConfig',
      responses: { '200': { description: '' } },
      summary: 'Handle DELETE requests to delete adapter config',
      tags: ['SystemAPI'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ adapter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/adapter/operation',
    describeRoute({
      description: 'Used to send operations to the adapters',
      operationId: 'idPostAdapterOperation',
      responses: { '200': { description: '' } },
      summary: 'Handle POST requests for Adapter Operations',
      tags: ['SystemAPI'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adapter: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          customBody: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          deleteOp: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/adapters',
    describeRoute({
      description: 'Fetches and returns all the adapters and ping adapters',
      operationId: 'idGetSystemAdapters',
      responses: { '200': SystemAdaptersRespWrapperResponse },
      summary: 'Handle GET request for adapters',
      tags: ['SystemAPI'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ adapter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/kubernetes',
    describeRoute({
      description: 'Used to add kubernetes config to System',
      operationId: 'idPostK8SConfig',
      responses: { '200': K8sConfigRespWrapperResponse },
      summary: 'Handle POST request for Kubernetes Config',
      tags: ['SystemAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/system/kubernetes',
    describeRoute({
      description: 'Used to delete kubernetes config to System',
      operationId: 'idDeleteK8SConfig',
      responses: { '200': { description: '' } },
      summary: 'Handle DELETE request for Kubernetes Config',
      tags: ['SystemAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/kubernetes/contexts',
    describeRoute({
      description: 'Returns the context list for a given k8s config',
      operationId: 'idPostK8SContexts',
      responses: { '200': K8sContextsRespWrapperResponse },
      summary: 'Handle POST requests for Kubernetes Context list',
      tags: ['SystemAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/kubernetes/ping',
    describeRoute({
      description: 'Fetches server version to simulate ping',
      operationId: 'idGetKubernetesPing',
      responses: { '200': { description: '' } },
      summary: 'Handle GET request for Kubernetes ping',
      tags: ['SystemAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/meshsync/grafana',
    describeRoute({
      description: 'Fetches Prometheus and Grafana',
      operationId: 'idMeshSyncGrafana',
      responses: { '200': V1ServicesMapResponseWrapperResponse },
      summary: 'Handle GET request for mesh-sync grafana',
      tags: ['SystemAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/meshsync/prometheus',
    describeRoute({
      description: 'Fetches Prometheus',
      operationId: 'idMeshSyncPrometheus',
      responses: { '200': V1ServicesMapResponseWrapperResponse },
      summary: 'Handle GET request for fetching prometheus',
      tags: ['SystemAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/sync',
    describeRoute({
      description: 'Used to send session data to the UI for initial sync',
      operationId: 'idSystemSync',
      responses: { '200': UserLoadTestPrefsRespWrapperResponse },
      summary: 'Handle GET request for config sync',
      tags: ['SystemAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/version',
    describeRoute({
      description: 'Returns the running Meshery version',
      operationId: 'idGetSystemVersion',
      responses: { '200': MesheryVersionRespWrapperResponse },
      summary: 'Handle GET request for system/server version',
      tags: ['SystemAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/telemetry/metrics/board_import',
    describeRoute({
      description: 'Used for importing Grafana board for Prometheus',
      operationId: 'idPostPrometheusBoardImport',
      responses: { '200': PrometheusBoardImportRespWrapperResponse },
      summary: 'Handle POST request for Prometheus board import',
      tags: ['PrometheusAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/telemetry/metrics/boards',
    describeRoute({
      description: 'Used to persist selected board and panels',
      operationId: 'idPostPrometheusBoard',
      responses: { '200': { description: '' } },
      summary: 'Handle POST request for Prometheus board',
      tags: ['PrometheusAPI'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(SelectedGrafanaConfigSchema))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                board: Schema.optionalKey(
                  Schema.Struct({
                    org_id: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                      ),
                    ),
                    panels: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              alert: Schema.optionalKey(
                                Schema.Struct({
                                  alertRuleTags: Schema.optionalKey(
                                    Schema.Record(Schema.String, Schema.String),
                                  ),
                                  conditions: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.Struct({
                                            evaluator: Schema.optionalKey(
                                              Schema.Struct({
                                                params: Schema.optionalKey(
                                                  Schema.Unknown.pipe(
                                                    Schema.decodeTo(
                                                      Schema.Unknown,
                                                      SchemaTransformation.transform<
                                                        unknown,
                                                        unknown
                                                      >({
                                                        decode: (input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        encode: (output) => output,
                                                      }),
                                                    ),
                                                    Schema.decodeTo(
                                                      Schema.Array(
                                                        Schema.String.check(
                                                          Schema.isPattern(
                                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                          ),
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
                                                    ),
                                                  ),
                                                ),
                                                type: Schema.optionalKey(Schema.String),
                                              }),
                                            ),
                                            operator: Schema.optionalKey(AlertOperatorSchema),
                                            query: Schema.optionalKey(
                                              Schema.Struct({
                                                params: Schema.optionalKey(
                                                  Schema.Unknown.pipe(
                                                    Schema.decodeTo(
                                                      Schema.Unknown,
                                                      SchemaTransformation.transform<
                                                        unknown,
                                                        unknown
                                                      >({
                                                        decode: (input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        encode: (output) => output,
                                                      }),
                                                    ),
                                                    Schema.decodeTo(Schema.Array(Schema.String)),
                                                  ),
                                                ),
                                              }),
                                            ),
                                            reducer: Schema.optionalKey(
                                              Schema.Struct({
                                                params: Schema.optionalKey(
                                                  Schema.Unknown.pipe(
                                                    Schema.decodeTo(
                                                      Schema.Unknown,
                                                      SchemaTransformation.transform<
                                                        unknown,
                                                        unknown
                                                      >({
                                                        decode: (input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        encode: (output) => output,
                                                      }),
                                                    ),
                                                    Schema.decodeTo(Schema.Array(Schema.String)),
                                                  ),
                                                ),
                                                type: Schema.optionalKey(Schema.String),
                                              }),
                                            ),
                                            type: Schema.optionalKey(Schema.String),
                                          }),
                                        ),
                                      ),
                                    ),
                                  ),
                                  executionErrorState: Schema.optionalKey(Schema.String),
                                  for: Schema.optionalKey(Schema.String),
                                  frequency: Schema.optionalKey(Schema.String),
                                  handler: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  message: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                  noDataState: Schema.optionalKey(Schema.String),
                                  notifications: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          Schema.Struct({
                                            disableResolveMessage: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              ),
                                            ),
                                            frequency: Schema.optionalKey(Schema.String),
                                            id: Schema.optionalKey(
                                              Schema.BigIntFromString.check(
                                                Schema.isBetweenBigInt({
                                                  minimum: -9223372036854775808n,
                                                  maximum: 9223372036854775807n,
                                                }),
                                              ),
                                            ),
                                            isDefault: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              ),
                                            ),
                                            name: Schema.optionalKey(Schema.String),
                                            sendReminder: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              ),
                                            ),
                                            settings: Schema.optionalKey(Schema.Struct({})),
                                            type: Schema.optionalKey(Schema.String),
                                            uid: Schema.optionalKey(Schema.String),
                                          }).annotate({
                                            description:
                                              'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                          }),
                                        ),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              aliasColors: Schema.optionalKey(Schema.Struct({})),
                              bars: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              cards: Schema.optionalKey(
                                Schema.Struct({
                                  cardPadding: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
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
                                  cardRound: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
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
                              collapsed: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              color: Schema.optionalKey(
                                Schema.Struct({
                                  cardColor: Schema.optionalKey(Schema.String),
                                  colorScale: Schema.optionalKey(Schema.String),
                                  colorScheme: Schema.optionalKey(Schema.String),
                                  exponent: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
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
                                  max: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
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
                                  min: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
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
                                  mode: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              colorBackground: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              colorValue: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              colors: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                              ),
                              columns: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(ColumnSchema)),
                                ),
                              ),
                              content: Schema.optionalKey(Schema.String),
                              dashLength: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              dashboardTags: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                              ),
                              dashes: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              dataFormat: Schema.optionalKey(Schema.String),
                              datasource: Schema.optionalKey(Schema.String),
                              decimals: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              description: Schema.optionalKey(Schema.String),
                              editable: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              error: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              fieldConfig: Schema.optionalKey(
                                Schema.Struct({
                                  defaults: Schema.optionalKey(
                                    Schema.Struct({
                                      threshold: Schema.optionalKey(
                                        Schema.Struct({
                                          mode: Schema.optionalKey(Schema.String),
                                          steps: Schema.optionalKey(
                                            Schema.Unknown.pipe(
                                              Schema.decodeTo(
                                                Schema.Unknown,
                                                SchemaTransformation.transform<unknown, unknown>({
                                                  decode: (input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  encode: (output) => output,
                                                }),
                                              ),
                                              Schema.decodeTo(
                                                Schema.Array(
                                                  Schema.Struct({
                                                    color: Schema.optionalKey(Schema.String),
                                                    value: Schema.optionalKey(Schema.String),
                                                  }),
                                                ),
                                              ),
                                            ),
                                          ),
                                        }),
                                      ),
                                      unit: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                }),
                              ),
                              fill: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              folderId: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              format: Schema.optionalKey(Schema.String),
                              gauge: Schema.optionalKey(
                                Schema.Struct({
                                  maxValue: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    )
                                      .pipe(
                                        Schema.decodeTo(
                                          Schema.Finite,
                                          SchemaTransformation.transform({
                                            decode: (input) => Number(input),
                                            encode: (output) => String(output),
                                          }),
                                        ),
                                      )
                                      .check(
                                        Schema.isBetween({
                                          minimum: -3.4028234663852886e38,
                                          maximum: 3.4028234663852886e38,
                                        }),
                                      ),
                                  ),
                                  minValue: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
                                    )
                                      .pipe(
                                        Schema.decodeTo(
                                          Schema.Finite,
                                          SchemaTransformation.transform({
                                            decode: (input) => Number(input),
                                            encode: (output) => String(output),
                                          }),
                                        ),
                                      )
                                      .check(
                                        Schema.isBetween({
                                          minimum: -3.4028234663852886e38,
                                          maximum: 3.4028234663852886e38,
                                        }),
                                      ),
                                  ),
                                  show: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  thresholdLabels: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  thresholdMarkers: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }).annotate({ description: 'for a stat' }),
                              ),
                              gridPos: Schema.optionalKey(
                                Schema.Struct({
                                  h: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  w: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  x: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  y: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                              headings: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              height: Schema.optionalKey(Schema.Struct({})),
                              hideTimeOverride: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              hideZeroBuckets: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              highlightCards: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              id: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              isNew: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              leftYAxisLabel: Schema.optionalKey(Schema.String),
                              legend: Schema.optionalKey(
                                Schema.Struct({
                                  alignAsTable: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  avg: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  current: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  hideEmpty: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  hideZero: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  max: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  min: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  rightSide: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  show: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  sideWidth: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: 0n,
                                        maximum: 18446744073709551615n,
                                      }),
                                    ),
                                  ),
                                  total: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  values: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }).annotate({ description: 'for a graph panel' }),
                              ),
                              limit: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              lines: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              linewidth: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              links: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.Struct({
                                        asDropdown: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        dashUri: Schema.optionalKey(Schema.String),
                                        dashboard: Schema.optionalKey(Schema.String),
                                        icon: Schema.optionalKey(Schema.String),
                                        includeVars: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        keepTime: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        params: Schema.optionalKey(Schema.String),
                                        tags: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        targetBlank: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        title: Schema.optionalKey(Schema.String),
                                        tooltip: Schema.optionalKey(Schema.String),
                                        type: Schema.optionalKey(Schema.String),
                                        url: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                              mappingType: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              mappingTypes: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.Struct({
                                        name: Schema.optionalKey(Schema.String),
                                        value: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                              maxDataPoints: Schema.optionalKey(
                                Schema.Struct({
                                  Valid: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  Value: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                              minSpan: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                )
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(
                                    Schema.isBetween({
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                  ),
                              ),
                              mode: Schema.optionalKey(Schema.String),
                              nameFilter: Schema.optionalKey(Schema.String),
                              nullPointMode: Schema.optionalKey(Schema.String),
                              onlyAlertsOnDashboard: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              options: Schema.optionalKey(
                                Schema.Struct({
                                  colorMode: Schema.optionalKey(Schema.String),
                                  content: Schema.optionalKey(Schema.String),
                                  displayMode: Schema.optionalKey(Schema.String),
                                  graphMode: Schema.optionalKey(Schema.String),
                                  justifyMode: Schema.optionalKey(Schema.String),
                                  mode: Schema.optionalKey(Schema.String),
                                  orientation: Schema.optionalKey(Schema.String),
                                  reduceOptions: Schema.optionalKey(
                                    Schema.Struct({
                                      calcs: Schema.optionalKey(
                                        Schema.Unknown.pipe(
                                          Schema.decodeTo(
                                            Schema.Unknown,
                                            SchemaTransformation.transform<unknown, unknown>({
                                              decode: (input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              encode: (output) => output,
                                            }),
                                          ),
                                          Schema.decodeTo(Schema.Array(Schema.String)),
                                        ),
                                      ),
                                      fields: Schema.optionalKey(Schema.String),
                                      values: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Boolean,
                                            SchemaTransformation.transform({
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              encode: (output) => (output ? 'true' : 'false'),
                                            }),
                                          ),
                                        ),
                                      ),
                                    }),
                                  ),
                                  textMode: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              pageSize: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              panels: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(PanelSchema)),
                                ),
                              ),
                              percentage: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              pointradius: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                )
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(
                                    Schema.isBetween({
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                  ),
                              ),
                              points: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              postfix: Schema.optionalKey(Schema.String),
                              postfixFontSize: Schema.optionalKey(Schema.String),
                              prefix: Schema.optionalKey(Schema.String),
                              prefixFontSize: Schema.optionalKey(Schema.String),
                              query: Schema.optionalKey(Schema.String),
                              rangeMaps: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(RangeMapSchema)),
                                ),
                              ),
                              recent: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              renderer: Schema.optionalKey(Schema.String),
                              repeat: Schema.optionalKey(Schema.String),
                              repeatPanelId: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ).annotate({
                                  description:
                                    'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                                }),
                              ),
                              reverseYBuckets: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              rightYAxisLabel: Schema.optionalKey(Schema.String),
                              scopedVars: Schema.optionalKey(
                                Schema.Record(
                                  Schema.String,
                                  Schema.Struct({
                                    selected: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    text: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                              scroll: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              search: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              seriesOverrides: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.Struct({
                                        alias: Schema.optionalKey(Schema.String),
                                        bars: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        color: Schema.optionalKey(Schema.String),
                                        dashes: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        fill: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        fillBelowTo: Schema.optionalKey(Schema.String),
                                        legend: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        lines: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        linewidth: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        nullPointMode: Schema.optionalKey(Schema.String),
                                        stack: Schema.optionalKey(
                                          Schema.Struct({
                                            Flag: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              ),
                                            ),
                                            Value: Schema.optionalKey(Schema.String),
                                          }),
                                        ),
                                        transform: Schema.optionalKey(Schema.String),
                                        yaxis: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        zindex: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                      }).annotate({ description: 'for a graph panel' }),
                                    ),
                                  ),
                                ),
                              ),
                              show: Schema.optionalKey(Schema.String),
                              showHeader: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              sort: Schema.optionalKey(
                                Schema.Struct({
                                  col: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  desc: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }).annotate({ description: 'for a graph panel' }),
                              ),
                              sortOrder: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              spaceLength: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              span: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                )
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(
                                    Schema.isBetween({
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                  ),
                              ),
                              sparkline: Schema.optionalKey(
                                Schema.Struct({
                                  fillColor: Schema.optionalKey(Schema.String),
                                  full: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  lineColor: Schema.optionalKey(Schema.String),
                                  show: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  ymax: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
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
                                  ymin: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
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
                                }).annotate({ description: 'for a stat' }),
                              ),
                              stack: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              starred: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              stateFilter: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                              ),
                              steppedLine: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              styles: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.Struct({
                                        alias: Schema.optionalKey(Schema.String),
                                        colorMode: Schema.optionalKey(Schema.String),
                                        colors: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        dateFormat: Schema.optionalKey(Schema.String),
                                        decimals: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: 0n,
                                              maximum: 18446744073709551615n,
                                            }),
                                          ),
                                        ),
                                        link: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        linkTargetBlank: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        linkTooltip: Schema.optionalKey(Schema.String),
                                        linkUrl: Schema.optionalKey(Schema.String),
                                        mappingType: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        pattern: Schema.optionalKey(Schema.String),
                                        thresholds: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        type: Schema.optionalKey(Schema.String),
                                        unit: Schema.optionalKey(Schema.String),
                                        valueMaps: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(ValueMapSchema)),
                                          ),
                                        ),
                                      }).annotate({ description: 'for a table' }),
                                    ),
                                  ),
                                ),
                              ),
                              tags: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                              ),
                              targets: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.Struct({
                                        alias: Schema.optionalKey(Schema.String),
                                        aliasBy: Schema.optionalKey(Schema.String),
                                        alignOptions: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(
                                              Schema.Array(
                                                Schema.Struct({
                                                  expanded: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(
                                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                      ),
                                                    ).pipe(
                                                      Schema.decodeTo(
                                                        Schema.Boolean,
                                                        SchemaTransformation.transform({
                                                          decode: (input) =>
                                                            /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                              input,
                                                            ),
                                                          encode: (output) =>
                                                            output ? 'true' : 'false',
                                                        }),
                                                      ),
                                                    ),
                                                  ),
                                                  label: Schema.optionalKey(Schema.String),
                                                  options: Schema.optionalKey(
                                                    Schema.Unknown.pipe(
                                                      Schema.decodeTo(
                                                        Schema.Unknown,
                                                        SchemaTransformation.transform<
                                                          unknown,
                                                          unknown
                                                        >({
                                                          decode: (input) =>
                                                            input === undefined ||
                                                            Array.isArray(input)
                                                              ? input
                                                              : [input],
                                                          encode: (output) => output,
                                                        }),
                                                      ),
                                                      Schema.decodeTo(
                                                        Schema.Array(
                                                          Schema.Struct({
                                                            label: Schema.optionalKey(
                                                              Schema.String,
                                                            ),
                                                            metricKinds: Schema.optionalKey(
                                                              Schema.Unknown.pipe(
                                                                Schema.decodeTo(
                                                                  Schema.Unknown,
                                                                  SchemaTransformation.transform<
                                                                    unknown,
                                                                    unknown
                                                                  >({
                                                                    decode: (input) =>
                                                                      input === undefined ||
                                                                      Array.isArray(input)
                                                                        ? input
                                                                        : [input],
                                                                    encode: (output) => output,
                                                                  }),
                                                                ),
                                                                Schema.decodeTo(
                                                                  Schema.Array(Schema.String),
                                                                ),
                                                              ),
                                                            ),
                                                            text: Schema.optionalKey(Schema.String),
                                                            value: Schema.optionalKey(
                                                              Schema.String,
                                                            ),
                                                            valueTypes: Schema.optionalKey(
                                                              Schema.Unknown.pipe(
                                                                Schema.decodeTo(
                                                                  Schema.Unknown,
                                                                  SchemaTransformation.transform<
                                                                    unknown,
                                                                    unknown
                                                                  >({
                                                                    decode: (input) =>
                                                                      input === undefined ||
                                                                      Array.isArray(input)
                                                                        ? input
                                                                        : [input],
                                                                    encode: (output) => output,
                                                                  }),
                                                                ),
                                                                Schema.decodeTo(
                                                                  Schema.Array(Schema.String),
                                                                ),
                                                              ),
                                                            ),
                                                          }).annotate({
                                                            description:
                                                              'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                          }),
                                                        ),
                                                      ),
                                                    ),
                                                  ),
                                                }).annotate({
                                                  description:
                                                    'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                                }),
                                              ),
                                            ),
                                          ),
                                        ),
                                        alignmentPeriod: Schema.optionalKey(Schema.String),
                                        bucketAggs: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(
                                              Schema.Array(
                                                Schema.Struct({
                                                  field: Schema.optionalKey(Schema.String),
                                                  id: Schema.optionalKey(Schema.String),
                                                  settings: Schema.optionalKey(
                                                    Schema.Struct({
                                                      interval: Schema.optionalKey(Schema.String),
                                                      min_doc_count: Schema.optionalKey(
                                                        Schema.Struct({}),
                                                      ),
                                                      order: Schema.optionalKey(Schema.String),
                                                      orderBy: Schema.optionalKey(Schema.String),
                                                      size: Schema.optionalKey(Schema.String),
                                                    }),
                                                  ),
                                                  type: Schema.optionalKey(Schema.String),
                                                }),
                                              ),
                                            ),
                                          ),
                                        ),
                                        crossSeriesReducer: Schema.optionalKey(Schema.String),
                                        datasource: Schema.optionalKey(Schema.String),
                                        dimensions: Schema.optionalKey(
                                          Schema.Record(Schema.String, Schema.String),
                                        ),
                                        dsType: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description: 'For Elasticsearch',
                                          }),
                                        ),
                                        expr: Schema.optionalKey(
                                          Schema.String.annotate({ description: 'For Prometheus' }),
                                        ),
                                        filters: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        format: Schema.optionalKey(Schema.String),
                                        group: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(
                                              Schema.Array(
                                                Schema.Struct({
                                                  params: Schema.optionalKey(
                                                    Schema.Unknown.pipe(
                                                      Schema.decodeTo(
                                                        Schema.Unknown,
                                                        SchemaTransformation.transform<
                                                          unknown,
                                                          unknown
                                                        >({
                                                          decode: (input) =>
                                                            input === undefined ||
                                                            Array.isArray(input)
                                                              ? input
                                                              : [input],
                                                          encode: (output) => output,
                                                        }),
                                                      ),
                                                      Schema.decodeTo(Schema.Array(Schema.String)),
                                                    ),
                                                  ),
                                                  type: Schema.optionalKey(Schema.String),
                                                }),
                                              ),
                                            ),
                                          ),
                                        ),
                                        groupBys: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        hide: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        instant: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        interval: Schema.optionalKey(Schema.String),
                                        intervalFactor: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        legendFormat: Schema.optionalKey(Schema.String),
                                        measurement: Schema.optionalKey(
                                          Schema.String.annotate({ description: 'For InfluxDB' }),
                                        ),
                                        metricColumn: Schema.optionalKey(Schema.String),
                                        metricKind: Schema.optionalKey(Schema.String),
                                        metricName: Schema.optionalKey(Schema.String),
                                        metricType: Schema.optionalKey(Schema.String),
                                        metrics: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(
                                              Schema.Array(
                                                Schema.Struct({
                                                  field: Schema.optionalKey(Schema.String),
                                                  id: Schema.optionalKey(Schema.String),
                                                  type: Schema.optionalKey(Schema.String),
                                                }),
                                              ),
                                            ),
                                          ),
                                        ),
                                        namespace: Schema.optionalKey(
                                          Schema.String.annotate({ description: 'For CloudWatch' }),
                                        ),
                                        perSeriesAligner: Schema.optionalKey(Schema.String),
                                        period: Schema.optionalKey(Schema.String),
                                        projectName: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                          }),
                                        ),
                                        query: Schema.optionalKey(Schema.String),
                                        rawQuery: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        rawSql: Schema.optionalKey(Schema.String),
                                        refId: Schema.optionalKey(Schema.String),
                                        region: Schema.optionalKey(Schema.String),
                                        select: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(
                                              Schema.Array(
                                                Schema.Unknown.pipe(
                                                  Schema.decodeTo(
                                                    Schema.Unknown,
                                                    SchemaTransformation.transform<
                                                      unknown,
                                                      unknown
                                                    >({
                                                      decode: (input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      encode: (output) => output,
                                                    }),
                                                  ),
                                                  Schema.decodeTo(
                                                    Schema.Array(
                                                      Schema.Struct({
                                                        params: Schema.optionalKey(
                                                          Schema.Unknown.pipe(
                                                            Schema.decodeTo(
                                                              Schema.Unknown,
                                                              SchemaTransformation.transform<
                                                                unknown,
                                                                unknown
                                                              >({
                                                                decode: (input) =>
                                                                  input === undefined ||
                                                                  Array.isArray(input)
                                                                    ? input
                                                                    : [input],
                                                                encode: (output) => output,
                                                              }),
                                                            ),
                                                            Schema.decodeTo(
                                                              Schema.Array(Schema.String),
                                                            ),
                                                          ),
                                                        ),
                                                        type: Schema.optionalKey(Schema.String),
                                                      }),
                                                    ),
                                                  ),
                                                ),
                                              ),
                                            ),
                                          ),
                                        ),
                                        statistics: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        step: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        table: Schema.optionalKey(
                                          Schema.String.annotate({ description: 'For PostgreSQL' }),
                                        ),
                                        target: Schema.optionalKey(
                                          Schema.String.annotate({ description: 'For Graphite' }),
                                        ),
                                        timeColumn: Schema.optionalKey(Schema.String),
                                        timeField: Schema.optionalKey(Schema.String),
                                        valueType: Schema.optionalKey(Schema.String),
                                        where: Schema.optionalKey(
                                          Schema.Unknown.pipe(
                                            Schema.decodeTo(
                                              Schema.Unknown,
                                              SchemaTransformation.transform<unknown, unknown>({
                                                decode: (input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                encode: (output) => output,
                                              }),
                                            ),
                                            Schema.decodeTo(
                                              Schema.Array(
                                                Schema.Struct({
                                                  datatype: Schema.optionalKey(Schema.String),
                                                  name: Schema.optionalKey(Schema.String),
                                                  params: Schema.optionalKey(
                                                    Schema.Unknown.pipe(
                                                      Schema.decodeTo(
                                                        Schema.Unknown,
                                                        SchemaTransformation.transform<
                                                          unknown,
                                                          unknown
                                                        >({
                                                          decode: (input) =>
                                                            input === undefined ||
                                                            Array.isArray(input)
                                                              ? input
                                                              : [input],
                                                          encode: (output) => output,
                                                        }),
                                                      ),
                                                      Schema.decodeTo(Schema.Array(Schema.String)),
                                                    ),
                                                  ),
                                                  type: Schema.optionalKey(Schema.String),
                                                }),
                                              ),
                                            ),
                                          ),
                                        ),
                                      }).annotate({ description: 'for an any panel' }),
                                    ),
                                  ),
                                ),
                              ),
                              thresholds: Schema.optionalKey(Schema.String),
                              timeFrom: Schema.optionalKey(Schema.String),
                              timeShift: Schema.optionalKey(Schema.String),
                              title: Schema.optionalKey(Schema.String),
                              tooltip: Schema.optionalKey(
                                Schema.Struct({
                                  msResolution: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  shared: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  sort: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  value_type: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              tooltipDecimals: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              transform: Schema.optionalKey(Schema.String),
                              transparent: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              type: Schema.optionalKey(Schema.String),
                              valueFontSize: Schema.optionalKey(Schema.String),
                              valueMaps: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(ValueMapSchema)),
                                ),
                              ),
                              valueName: Schema.optionalKey(Schema.String),
                              'x-axis': Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              xAxis: Schema.optionalKey(
                                Schema.Struct({
                                  show: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              xBucketNumber: Schema.optionalKey(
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
                              xBucketSize: Schema.optionalKey(Schema.String),
                              xaxis: Schema.optionalKey(
                                Schema.Struct({
                                  decimals: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  format: Schema.optionalKey(Schema.String),
                                  label: Schema.optionalKey(Schema.String),
                                  logBase: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  max: Schema.optionalKey(
                                    Schema.Struct({
                                      Valid: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Boolean,
                                            SchemaTransformation.transform({
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              encode: (output) => (output ? 'true' : 'false'),
                                            }),
                                          ),
                                        ),
                                      ),
                                      Value: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                          ),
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
                                  min: Schema.optionalKey(
                                    Schema.Struct({
                                      Valid: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Boolean,
                                            SchemaTransformation.transform({
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              encode: (output) => (output ? 'true' : 'false'),
                                            }),
                                          ),
                                        ),
                                      ),
                                      Value: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                          ),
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
                                  show: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }).annotate({ description: 'for a graph panel' }),
                              ),
                              'y-axis': Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              yAxis: Schema.optionalKey(
                                Schema.Struct({
                                  decimals: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  format: Schema.optionalKey(Schema.String),
                                  logBase: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  max: Schema.optionalKey(Schema.String),
                                  min: Schema.optionalKey(Schema.String),
                                  show: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  splitFactor: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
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
                              yBucketBound: Schema.optionalKey(Schema.String),
                              yBucketNumber: Schema.optionalKey(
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
                              yBucketSize: Schema.optionalKey(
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
                              y_formats: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                              ),
                              yaxes: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.Struct({
                                        decimals: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        format: Schema.optionalKey(Schema.String),
                                        label: Schema.optionalKey(Schema.String),
                                        logBase: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        max: Schema.optionalKey(
                                          Schema.Struct({
                                            Valid: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              ),
                                            ),
                                            Value: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                ),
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
                                        min: Schema.optionalKey(
                                          Schema.Struct({
                                            Valid: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              ),
                                            ),
                                            Value: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                ),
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
                                        show: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                      }).annotate({ description: 'for a graph panel' }),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                          ),
                        ),
                      ),
                    ),
                    slug: Schema.optionalKey(Schema.String),
                    template_vars: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              datasource: Schema.optionalKey(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: 0n,
                                        maximum: 18446744073709551615n,
                                      }),
                                    ),
                                  ),
                                  name: Schema.optionalKey(Schema.String),
                                }).annotate({
                                  description:
                                    'GrafanaDataSource represents a Grafana datasource like Prometheus',
                                }),
                              ),
                              hide: Schema.optionalKey(
                                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(Schema.isInt()),
                              ),
                              name: Schema.optionalKey(Schema.String),
                              query: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(Schema.Struct({})),
                            }).annotate({
                              description:
                                'GrafanaTemplateVars represents template variables in a bboard',
                            }),
                          ),
                        ),
                      ),
                    ),
                    title: Schema.optionalKey(Schema.String),
                    uid: Schema.optionalKey(Schema.String),
                    uri: Schema.optionalKey(Schema.String),
                  }).annotate({ description: 'GrafanaBoard represents a Grafana board' }),
                ),
                panels: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          alert: Schema.optionalKey(
                            Schema.Struct({
                              alertRuleTags: Schema.optionalKey(
                                Schema.Record(Schema.String, Schema.String),
                              ),
                              conditions: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.Struct({
                                        evaluator: Schema.optionalKey(
                                          Schema.Struct({
                                            params: Schema.optionalKey(
                                              Schema.Unknown.pipe(
                                                Schema.decodeTo(
                                                  Schema.Unknown,
                                                  SchemaTransformation.transform<unknown, unknown>({
                                                    decode: (input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    encode: (output) => output,
                                                  }),
                                                ),
                                                Schema.decodeTo(
                                                  Schema.Array(
                                                    Schema.String.check(
                                                      Schema.isPattern(
                                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                      ),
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
                                                ),
                                              ),
                                            ),
                                            type: Schema.optionalKey(Schema.String),
                                          }),
                                        ),
                                        operator: Schema.optionalKey(AlertOperatorSchema),
                                        query: Schema.optionalKey(
                                          Schema.Struct({
                                            params: Schema.optionalKey(
                                              Schema.Unknown.pipe(
                                                Schema.decodeTo(
                                                  Schema.Unknown,
                                                  SchemaTransformation.transform<unknown, unknown>({
                                                    decode: (input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    encode: (output) => output,
                                                  }),
                                                ),
                                                Schema.decodeTo(Schema.Array(Schema.String)),
                                              ),
                                            ),
                                          }),
                                        ),
                                        reducer: Schema.optionalKey(
                                          Schema.Struct({
                                            params: Schema.optionalKey(
                                              Schema.Unknown.pipe(
                                                Schema.decodeTo(
                                                  Schema.Unknown,
                                                  SchemaTransformation.transform<unknown, unknown>({
                                                    decode: (input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    encode: (output) => output,
                                                  }),
                                                ),
                                                Schema.decodeTo(Schema.Array(Schema.String)),
                                              ),
                                            ),
                                            type: Schema.optionalKey(Schema.String),
                                          }),
                                        ),
                                        type: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                              executionErrorState: Schema.optionalKey(Schema.String),
                              for: Schema.optionalKey(Schema.String),
                              frequency: Schema.optionalKey(Schema.String),
                              handler: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              message: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              noDataState: Schema.optionalKey(Schema.String),
                              notifications: Schema.optionalKey(
                                Schema.Unknown.pipe(
                                  Schema.decodeTo(
                                    Schema.Unknown,
                                    SchemaTransformation.transform<unknown, unknown>({
                                      decode: (input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      encode: (output) => output,
                                    }),
                                  ),
                                  Schema.decodeTo(
                                    Schema.Array(
                                      Schema.Struct({
                                        disableResolveMessage: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        frequency: Schema.optionalKey(Schema.String),
                                        id: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        isDefault: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        name: Schema.optionalKey(Schema.String),
                                        sendReminder: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        settings: Schema.optionalKey(Schema.Struct({})),
                                        type: Schema.optionalKey(Schema.String),
                                        uid: Schema.optionalKey(Schema.String),
                                      }).annotate({
                                        description:
                                          'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                          ),
                          aliasColors: Schema.optionalKey(Schema.Struct({})),
                          bars: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          cards: Schema.optionalKey(
                            Schema.Struct({
                              cardPadding: Schema.optionalKey(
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
                              cardRound: Schema.optionalKey(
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
                          collapsed: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          color: Schema.optionalKey(
                            Schema.Struct({
                              cardColor: Schema.optionalKey(Schema.String),
                              colorScale: Schema.optionalKey(Schema.String),
                              colorScheme: Schema.optionalKey(Schema.String),
                              exponent: Schema.optionalKey(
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
                              max: Schema.optionalKey(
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
                              min: Schema.optionalKey(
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
                              mode: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          colorBackground: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          colorValue: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          colors: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          columns: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(ColumnSchema)),
                            ),
                          ),
                          content: Schema.optionalKey(Schema.String),
                          dashLength: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          dashboardTags: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          dashes: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          dataFormat: Schema.optionalKey(Schema.String),
                          datasource: Schema.optionalKey(Schema.String),
                          decimals: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          description: Schema.optionalKey(Schema.String),
                          editable: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          error: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          fieldConfig: Schema.optionalKey(
                            Schema.Struct({
                              defaults: Schema.optionalKey(
                                Schema.Struct({
                                  threshold: Schema.optionalKey(
                                    Schema.Struct({
                                      mode: Schema.optionalKey(Schema.String),
                                      steps: Schema.optionalKey(
                                        Schema.Unknown.pipe(
                                          Schema.decodeTo(
                                            Schema.Unknown,
                                            SchemaTransformation.transform<unknown, unknown>({
                                              decode: (input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              encode: (output) => output,
                                            }),
                                          ),
                                          Schema.decodeTo(
                                            Schema.Array(
                                              Schema.Struct({
                                                color: Schema.optionalKey(Schema.String),
                                                value: Schema.optionalKey(Schema.String),
                                              }),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                  ),
                                  unit: Schema.optionalKey(Schema.String),
                                }),
                              ),
                            }),
                          ),
                          fill: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          folderId: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          format: Schema.optionalKey(Schema.String),
                          gauge: Schema.optionalKey(
                            Schema.Struct({
                              maxValue: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                )
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(
                                    Schema.isBetween({
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                  ),
                              ),
                              minValue: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                )
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Finite,
                                      SchemaTransformation.transform({
                                        decode: (input) => Number(input),
                                        encode: (output) => String(output),
                                      }),
                                    ),
                                  )
                                  .check(
                                    Schema.isBetween({
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                  ),
                              ),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              thresholdLabels: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              thresholdMarkers: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }).annotate({ description: 'for a stat' }),
                          ),
                          gridPos: Schema.optionalKey(
                            Schema.Struct({
                              h: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              w: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              x: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              y: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                            }),
                          ),
                          headings: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          height: Schema.optionalKey(Schema.Struct({})),
                          hideTimeOverride: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          hideZeroBuckets: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          highlightCards: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          id: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          isNew: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          leftYAxisLabel: Schema.optionalKey(Schema.String),
                          legend: Schema.optionalKey(
                            Schema.Struct({
                              alignAsTable: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              avg: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              current: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              hideEmpty: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              hideZero: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              max: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              min: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              rightSide: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              sideWidth: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              total: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              values: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }).annotate({ description: 'for a graph panel' }),
                          ),
                          limit: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          lines: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          linewidth: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          links: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    asDropdown: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    dashUri: Schema.optionalKey(Schema.String),
                                    dashboard: Schema.optionalKey(Schema.String),
                                    icon: Schema.optionalKey(Schema.String),
                                    includeVars: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    keepTime: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    params: Schema.optionalKey(Schema.String),
                                    tags: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    targetBlank: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    title: Schema.optionalKey(Schema.String),
                                    tooltip: Schema.optionalKey(Schema.String),
                                    type: Schema.optionalKey(Schema.String),
                                    url: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                            ),
                          ),
                          mappingType: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          mappingTypes: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    name: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            ),
                          ),
                          maxDataPoints: Schema.optionalKey(
                            Schema.Struct({
                              Valid: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              Value: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                            }),
                          ),
                          minSpan: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            )
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ),
                          ),
                          mode: Schema.optionalKey(Schema.String),
                          nameFilter: Schema.optionalKey(Schema.String),
                          nullPointMode: Schema.optionalKey(Schema.String),
                          onlyAlertsOnDashboard: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              colorMode: Schema.optionalKey(Schema.String),
                              content: Schema.optionalKey(Schema.String),
                              displayMode: Schema.optionalKey(Schema.String),
                              graphMode: Schema.optionalKey(Schema.String),
                              justifyMode: Schema.optionalKey(Schema.String),
                              mode: Schema.optionalKey(Schema.String),
                              orientation: Schema.optionalKey(Schema.String),
                              reduceOptions: Schema.optionalKey(
                                Schema.Struct({
                                  calcs: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(Schema.Array(Schema.String)),
                                    ),
                                  ),
                                  fields: Schema.optionalKey(Schema.String),
                                  values: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              textMode: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          pageSize: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          panels: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(PanelSchema)),
                            ),
                          ),
                          percentage: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          pointradius: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            )
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ),
                          ),
                          points: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          postfix: Schema.optionalKey(Schema.String),
                          postfixFontSize: Schema.optionalKey(Schema.String),
                          prefix: Schema.optionalKey(Schema.String),
                          prefixFontSize: Schema.optionalKey(Schema.String),
                          query: Schema.optionalKey(Schema.String),
                          rangeMaps: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(RangeMapSchema)),
                            ),
                          ),
                          recent: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          renderer: Schema.optionalKey(Schema.String),
                          repeat: Schema.optionalKey(Schema.String),
                          repeatPanelId: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ).annotate({
                              description:
                                'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                            }),
                          ),
                          reverseYBuckets: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          rightYAxisLabel: Schema.optionalKey(Schema.String),
                          scopedVars: Schema.optionalKey(
                            Schema.Record(
                              Schema.String,
                              Schema.Struct({
                                selected: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                text: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                          scroll: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          search: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          seriesOverrides: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    alias: Schema.optionalKey(Schema.String),
                                    bars: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    color: Schema.optionalKey(Schema.String),
                                    dashes: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    fill: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    fillBelowTo: Schema.optionalKey(Schema.String),
                                    legend: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    lines: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    linewidth: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    nullPointMode: Schema.optionalKey(Schema.String),
                                    stack: Schema.optionalKey(
                                      Schema.Struct({
                                        Flag: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        Value: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                    transform: Schema.optionalKey(Schema.String),
                                    yaxis: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    zindex: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                  }).annotate({ description: 'for a graph panel' }),
                                ),
                              ),
                            ),
                          ),
                          show: Schema.optionalKey(Schema.String),
                          showHeader: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          sort: Schema.optionalKey(
                            Schema.Struct({
                              col: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              desc: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }).annotate({ description: 'for a graph panel' }),
                          ),
                          sortOrder: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          spaceLength: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          span: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            )
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ),
                          ),
                          sparkline: Schema.optionalKey(
                            Schema.Struct({
                              fillColor: Schema.optionalKey(Schema.String),
                              full: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              lineColor: Schema.optionalKey(Schema.String),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              ymax: Schema.optionalKey(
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
                              ymin: Schema.optionalKey(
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
                            }).annotate({ description: 'for a stat' }),
                          ),
                          stack: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          starred: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          stateFilter: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          steppedLine: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          styles: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    alias: Schema.optionalKey(Schema.String),
                                    colorMode: Schema.optionalKey(Schema.String),
                                    colors: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    dateFormat: Schema.optionalKey(Schema.String),
                                    decimals: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: 0n,
                                          maximum: 18446744073709551615n,
                                        }),
                                      ),
                                    ),
                                    link: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    linkTargetBlank: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    linkTooltip: Schema.optionalKey(Schema.String),
                                    linkUrl: Schema.optionalKey(Schema.String),
                                    mappingType: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    pattern: Schema.optionalKey(Schema.String),
                                    thresholds: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    type: Schema.optionalKey(Schema.String),
                                    unit: Schema.optionalKey(Schema.String),
                                    valueMaps: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(ValueMapSchema)),
                                      ),
                                    ),
                                  }).annotate({ description: 'for a table' }),
                                ),
                              ),
                            ),
                          ),
                          tags: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          targets: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    alias: Schema.optionalKey(Schema.String),
                                    aliasBy: Schema.optionalKey(Schema.String),
                                    alignOptions: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.Struct({
                                              expanded: Schema.optionalKey(
                                                Schema.String.check(
                                                  Schema.isPattern(
                                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                  ),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Boolean,
                                                    SchemaTransformation.transform({
                                                      decode: (input) =>
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
                                                      encode: (output) =>
                                                        output ? 'true' : 'false',
                                                    }),
                                                  ),
                                                ),
                                              ),
                                              label: Schema.optionalKey(Schema.String),
                                              options: Schema.optionalKey(
                                                Schema.Unknown.pipe(
                                                  Schema.decodeTo(
                                                    Schema.Unknown,
                                                    SchemaTransformation.transform<
                                                      unknown,
                                                      unknown
                                                    >({
                                                      decode: (input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      encode: (output) => output,
                                                    }),
                                                  ),
                                                  Schema.decodeTo(
                                                    Schema.Array(
                                                      Schema.Struct({
                                                        label: Schema.optionalKey(Schema.String),
                                                        metricKinds: Schema.optionalKey(
                                                          Schema.Unknown.pipe(
                                                            Schema.decodeTo(
                                                              Schema.Unknown,
                                                              SchemaTransformation.transform<
                                                                unknown,
                                                                unknown
                                                              >({
                                                                decode: (input) =>
                                                                  input === undefined ||
                                                                  Array.isArray(input)
                                                                    ? input
                                                                    : [input],
                                                                encode: (output) => output,
                                                              }),
                                                            ),
                                                            Schema.decodeTo(
                                                              Schema.Array(Schema.String),
                                                            ),
                                                          ),
                                                        ),
                                                        text: Schema.optionalKey(Schema.String),
                                                        value: Schema.optionalKey(Schema.String),
                                                        valueTypes: Schema.optionalKey(
                                                          Schema.Unknown.pipe(
                                                            Schema.decodeTo(
                                                              Schema.Unknown,
                                                              SchemaTransformation.transform<
                                                                unknown,
                                                                unknown
                                                              >({
                                                                decode: (input) =>
                                                                  input === undefined ||
                                                                  Array.isArray(input)
                                                                    ? input
                                                                    : [input],
                                                                encode: (output) => output,
                                                              }),
                                                            ),
                                                            Schema.decodeTo(
                                                              Schema.Array(Schema.String),
                                                            ),
                                                          ),
                                                        ),
                                                      }).annotate({
                                                        description:
                                                          'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                      }),
                                                    ),
                                                  ),
                                                ),
                                              ),
                                            }).annotate({
                                              description:
                                                'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                    alignmentPeriod: Schema.optionalKey(Schema.String),
                                    bucketAggs: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.Struct({
                                              field: Schema.optionalKey(Schema.String),
                                              id: Schema.optionalKey(Schema.String),
                                              settings: Schema.optionalKey(
                                                Schema.Struct({
                                                  interval: Schema.optionalKey(Schema.String),
                                                  min_doc_count: Schema.optionalKey(
                                                    Schema.Struct({}),
                                                  ),
                                                  order: Schema.optionalKey(Schema.String),
                                                  orderBy: Schema.optionalKey(Schema.String),
                                                  size: Schema.optionalKey(Schema.String),
                                                }),
                                              ),
                                              type: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                    crossSeriesReducer: Schema.optionalKey(Schema.String),
                                    datasource: Schema.optionalKey(Schema.String),
                                    dimensions: Schema.optionalKey(
                                      Schema.Record(Schema.String, Schema.String),
                                    ),
                                    dsType: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For Elasticsearch' }),
                                    ),
                                    expr: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For Prometheus' }),
                                    ),
                                    filters: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    format: Schema.optionalKey(Schema.String),
                                    group: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.Struct({
                                              params: Schema.optionalKey(
                                                Schema.Unknown.pipe(
                                                  Schema.decodeTo(
                                                    Schema.Unknown,
                                                    SchemaTransformation.transform<
                                                      unknown,
                                                      unknown
                                                    >({
                                                      decode: (input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      encode: (output) => output,
                                                    }),
                                                  ),
                                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                                ),
                                              ),
                                              type: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                    groupBys: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    hide: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    instant: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    interval: Schema.optionalKey(Schema.String),
                                    intervalFactor: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    legendFormat: Schema.optionalKey(Schema.String),
                                    measurement: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For InfluxDB' }),
                                    ),
                                    metricColumn: Schema.optionalKey(Schema.String),
                                    metricKind: Schema.optionalKey(Schema.String),
                                    metricName: Schema.optionalKey(Schema.String),
                                    metricType: Schema.optionalKey(Schema.String),
                                    metrics: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.Struct({
                                              field: Schema.optionalKey(Schema.String),
                                              id: Schema.optionalKey(Schema.String),
                                              type: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                    namespace: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For CloudWatch' }),
                                    ),
                                    perSeriesAligner: Schema.optionalKey(Schema.String),
                                    period: Schema.optionalKey(Schema.String),
                                    projectName: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                      }),
                                    ),
                                    query: Schema.optionalKey(Schema.String),
                                    rawQuery: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    rawSql: Schema.optionalKey(Schema.String),
                                    refId: Schema.optionalKey(Schema.String),
                                    region: Schema.optionalKey(Schema.String),
                                    select: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.Unknown.pipe(
                                              Schema.decodeTo(
                                                Schema.Unknown,
                                                SchemaTransformation.transform<unknown, unknown>({
                                                  decode: (input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  encode: (output) => output,
                                                }),
                                              ),
                                              Schema.decodeTo(
                                                Schema.Array(
                                                  Schema.Struct({
                                                    params: Schema.optionalKey(
                                                      Schema.Unknown.pipe(
                                                        Schema.decodeTo(
                                                          Schema.Unknown,
                                                          SchemaTransformation.transform<
                                                            unknown,
                                                            unknown
                                                          >({
                                                            decode: (input) =>
                                                              input === undefined ||
                                                              Array.isArray(input)
                                                                ? input
                                                                : [input],
                                                            encode: (output) => output,
                                                          }),
                                                        ),
                                                        Schema.decodeTo(
                                                          Schema.Array(Schema.String),
                                                        ),
                                                      ),
                                                    ),
                                                    type: Schema.optionalKey(Schema.String),
                                                  }),
                                                ),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                    statistics: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    step: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    table: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For PostgreSQL' }),
                                    ),
                                    target: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For Graphite' }),
                                    ),
                                    timeColumn: Schema.optionalKey(Schema.String),
                                    timeField: Schema.optionalKey(Schema.String),
                                    valueType: Schema.optionalKey(Schema.String),
                                    where: Schema.optionalKey(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(
                                          Schema.Array(
                                            Schema.Struct({
                                              datatype: Schema.optionalKey(Schema.String),
                                              name: Schema.optionalKey(Schema.String),
                                              params: Schema.optionalKey(
                                                Schema.Unknown.pipe(
                                                  Schema.decodeTo(
                                                    Schema.Unknown,
                                                    SchemaTransformation.transform<
                                                      unknown,
                                                      unknown
                                                    >({
                                                      decode: (input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      encode: (output) => output,
                                                    }),
                                                  ),
                                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                                ),
                                              ),
                                              type: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                  }).annotate({ description: 'for an any panel' }),
                                ),
                              ),
                            ),
                          ),
                          thresholds: Schema.optionalKey(Schema.String),
                          timeFrom: Schema.optionalKey(Schema.String),
                          timeShift: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                          tooltip: Schema.optionalKey(
                            Schema.Struct({
                              msResolution: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              shared: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              sort: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              value_type: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          tooltipDecimals: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          transform: Schema.optionalKey(Schema.String),
                          transparent: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          type: Schema.optionalKey(Schema.String),
                          valueFontSize: Schema.optionalKey(Schema.String),
                          valueMaps: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(ValueMapSchema)),
                            ),
                          ),
                          valueName: Schema.optionalKey(Schema.String),
                          'x-axis': Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          xAxis: Schema.optionalKey(
                            Schema.Struct({
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }),
                          ),
                          xBucketNumber: Schema.optionalKey(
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
                          xBucketSize: Schema.optionalKey(Schema.String),
                          xaxis: Schema.optionalKey(
                            Schema.Struct({
                              decimals: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              format: Schema.optionalKey(Schema.String),
                              label: Schema.optionalKey(Schema.String),
                              logBase: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              max: Schema.optionalKey(
                                Schema.Struct({
                                  Valid: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  Value: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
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
                              min: Schema.optionalKey(
                                Schema.Struct({
                                  Valid: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  Value: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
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
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }).annotate({ description: 'for a graph panel' }),
                          ),
                          'y-axis': Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            ).pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            ),
                          ),
                          yAxis: Schema.optionalKey(
                            Schema.Struct({
                              decimals: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              format: Schema.optionalKey(Schema.String),
                              logBase: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              max: Schema.optionalKey(Schema.String),
                              min: Schema.optionalKey(Schema.String),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              splitFactor: Schema.optionalKey(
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
                          yBucketBound: Schema.optionalKey(Schema.String),
                          yBucketNumber: Schema.optionalKey(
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
                          yBucketSize: Schema.optionalKey(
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
                          y_formats: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          yaxes: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    decimals: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    format: Schema.optionalKey(Schema.String),
                                    label: Schema.optionalKey(Schema.String),
                                    logBase: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    max: Schema.optionalKey(
                                      Schema.Struct({
                                        Valid: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        Value: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                            ),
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
                                    min: Schema.optionalKey(
                                      Schema.Struct({
                                        Valid: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        Value: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                            ),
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
                                    show: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                  }).annotate({ description: 'for a graph panel' }),
                                ),
                              ),
                            ),
                          ),
                        }),
                      ),
                    ),
                  ),
                ),
                templateVars: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ),
                ),
              }).annotate({
                description:
                  'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
              }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/telemetry/metrics/config',
    describeRoute({
      description: 'Used for fetching Prometheus configuration',
      operationId: 'idGetPrometheusConfig',
      responses: { '200': PrometheusConfigResponseWrapperResponse },
      summary: 'Handle GET for Prometheus configuration',
      tags: ['PrometheusAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/telemetry/metrics/config',
    describeRoute({
      description: 'Used for persisting Prometheus configuration',
      operationId: 'idPostPrometheusConfig',
      responses: { '200': { description: '' } },
      summary: 'Handle POST for Prometheus configuration',
      tags: ['PrometheusAPI'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    validator('form', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/telemetry/metrics/config',
    describeRoute({
      description: 'Used for deleting Prometheus configuration',
      operationId: 'idDeletePrometheusConfig',
      responses: { '200': { description: '' } },
      summary: 'Handle DELETE for Prometheus configuration',
      tags: ['PrometheusAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/telemetry/metrics/grafana/boards',
    describeRoute({
      description: 'Used for fetching Grafana boards and panels',
      operationId: 'idGetGrafanaBoards',
      responses: { '200': GrafanaBoardsResponseWrapperResponse },
      summary: 'Handle GET request for Grafana boards',
      tags: ['GrafanaAPI'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardSearch: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/telemetry/metrics/grafana/boards',
    describeRoute({
      description: 'Used for persist Grafana boards and panel selections',
      operationId: 'idPostGrafanaBoards',
      responses: { '200': { description: '' } },
      summary: 'Handle POST request for Grafana boards',
      tags: ['GrafanaAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/telemetry/metrics/grafana/config',
    describeRoute({
      description: 'Used for fetching Grafana configuration',
      operationId: 'idGetGrafanaConfig',
      responses: { '200': GrafanaConfigResponseWrapperResponse },
      summary: 'Handle GET request for Grafana configuration',
      tags: ['GrafanaAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/telemetry/metrics/grafana/config',
    describeRoute({
      description: 'Used for persisting Grafana configuration',
      operationId: 'idPostGrafanaConfig',
      responses: { '200': { description: '' } },
      summary: 'Handle POST request for Grafana configuration',
      tags: ['GrafanaAPI'],
    }),
    validator('json', Schema.toStandardSchemaV1(GrafanaConfigParamsSchema)),
    validator('form', Schema.toStandardSchemaV1(GrafanaConfigParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/telemetry/metrics/grafana/config',
    describeRoute({
      description: 'Used for Delete Grafana configuration',
      operationId: 'idDeleteGrafanaConfig',
      responses: { '200': { description: '' } },
      summary: 'Handle DELETE request for Grafana configuration',
      tags: ['GrafanaAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/telemetry/metrics/grafana/ping',
    describeRoute({
      description: 'Used to initiate a Grafana ping',
      operationId: 'idGetGrafanaPing',
      responses: { '200': { description: '' } },
      summary: 'Handle GET request for Grafana ping',
      tags: ['GrafanaAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/telemetry/metrics/grafana/query',
    describeRoute({
      description: 'Used for handling Grafana queries',
      operationId: 'idGetGrafanaQuery',
      responses: { '200': { description: '' } },
      summary: 'Handle GET request for Grafana queries',
      tags: ['GrafanaAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/telemetry/metrics/grafana/scan',
    describeRoute({
      description: 'Fetches and returns Grafana',
      operationId: 'idGetGrafana',
      responses: { '200': V1ServicesMapResponseWrapperResponse },
      summary: 'Handle GET request for Grafana',
      tags: ['GrafanaAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/telemetry/metrics/ping',
    describeRoute({
      description: 'Used to ping prometheus',
      operationId: 'idGetPrometheusPing',
      responses: { '200': { description: '' } },
      summary: 'Handle GET request for Prometheus Ping',
      tags: ['PrometheusAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/telemetry/metrics/query',
    describeRoute({
      description: 'Used to prometheus queries',
      operationId: 'idGetPrometheusQuery',
      responses: { '200': { description: '' } },
      summary: 'Handle GET request for Prometheus Query',
      tags: ['PrometheusAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/telemetry/metrics/static-board',
    describeRoute({
      description: 'Used to fetch the static board',
      operationId: 'idGetPrometheusStaticBoard',
      responses: { '200': PrometheusStaticBoardRespWrapperResponse },
      summary: 'Handle GET request for Prometheus static board',
      tags: ['PrometheusAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/login',
    describeRoute({
      description: 'Redirects user for auth or issues session',
      operationId: 'idGetUserLogin',
      responses: { '200': { description: '' } },
      summary: 'Handlers GET request for User login',
      tags: ['UserAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/logout',
    describeRoute({
      description: 'Redirects user for auth or issues session',
      operationId: 'idGetUserLogout',
      responses: { '200': { description: '' } },
      summary: 'Handlers GET request for User logout',
      tags: ['UserAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/performance/profiles',
    describeRoute({
      description: 'Returns the list of all the performance profiles saved by the current user',
      operationId: 'idGetPerformanceProfiles',
      responses: { '200': PerformanceProfilesResponseWrapperResponse },
      summary: 'Handle GET requests for performance profiles',
      tags: ['PerformanceAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/performance/profiles',
    describeRoute({
      description: "Save performance profile using the current provider's persistence mechanism",
      operationId: 'idSavePerformanceProfile',
      responses: { '200': PerformanceProfileResponseWrapperResponse },
      summary: 'Handle POST requests for saving performance profile',
      tags: ['PerformanceAPI'],
    }),
    validator('json', Schema.toStandardSchemaV1(PerformanceProfileParametersSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          concurrent_request: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'number of concurrent requests' }),
          ),
          duration: Schema.optionalKey(
            Schema.String.annotate({ description: 'duration of tests e.g. 30s' }),
          ),
          endpoints: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'array of urls of performance results' }),
          ),
          load_generators: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'array of load generators' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'name of performance profile' }),
          ),
          qps: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'qps in integer' }),
          ),
          service_mesh: Schema.optionalKey(
            Schema.String.annotate({ description: 'service mesh for performance tests' }),
          ),
        }).annotate({
          description:
            'PerformanceProfileParameters structs contains parameters to save a performance profile',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/performance/profiles/results',
    describeRoute({
      description: 'Returns pages of all the performance results from Remote Provider',
      operationId: 'idGetAllPerformanceResults',
      responses: { '200': PerformanceResultsResponseWrapperResponse },
      summary: 'Handles GET requests for performance results',
      tags: ['PerformanceAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/performance/profiles/:id',
    describeRoute({
      description: 'Returns single performance profile with the given id',
      operationId: 'idGetSinglePerformanceProfile',
      responses: { '200': PerformanceProfileResponseWrapperResponse },
      summary: 'Handle GET requests for performance results of a profile',
      tags: ['PerformanceAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/performance/profiles/:id',
    describeRoute({
      description: 'Deletes a performance profile with the given id',
      operationId: 'idDeletePerformanceProfile',
      responses: { '200': NoContentWrapperResponse },
      summary: 'Handle Delete requests for performance profiles',
      tags: ['PerformanceAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/performance/profiles/:id/results',
    describeRoute({
      description: 'Fetchs pages of results from Remote Provider for the given id',
      operationId: 'idGETProfileResults',
      responses: { '200': PerformanceResultsResponseWrapperResponse },
      summary: 'Handle GET request for results of a profile',
      tags: ['PerformanceAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/performance/profiles/:id/run',
    describeRoute({
      description: 'Runs the load test with the given parameters',
      operationId: 'idRunPerformanceTest',
      responses: { '200': { description: '' } },
      summary: 'Handle GET request to run a performance test',
      tags: ['PerformanceAPI'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/prefs',
    describeRoute({
      description: 'Returns User Load Test Preferences',
      operationId: 'idGetUserTestPrefs',
      responses: { '200': UserLoadTestPrefsRespWrapperResponse },
      summary: 'Handle GET for User Load Test Preferences',
      tags: ['UserAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/prefs',
    describeRoute({
      description: 'Updates User Load Test Preferences',
      operationId: 'idPostUserTestPrefs',
      responses: { '200': UserLoadTestPrefsRespWrapperResponse },
      summary: 'Handle GET for User Load Test Preferences',
      tags: ['UserAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/prefs/perf',
    describeRoute({
      description: 'Used for fetching load test preferences',
      operationId: 'idGetLoadPreferences',
      responses: { '200': LoadTestPreferencesWrapperResponse },
      summary: 'Handle GET request for load test preferences',
      tags: ['UserAPI'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/prefs/perf',
    describeRoute({
      description: 'Used for persisting load test preferences',
      operationId: 'idPostLoadPreferences',
      responses: { '200': { description: '' } },
      summary: 'Handle POST request for load test preferences',
      tags: ['UserAPI'],
    }),
    validator('json', Schema.toStandardSchemaV1(PerformanceTestConfigSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clients: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    body: Schema.optionalKey(Schema.String),
                    connections: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    content_type: Schema.optionalKey(Schema.String),
                    cookies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    endpoint_urls: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ),
                    ),
                    headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    internal: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                    load_generator: Schema.optionalKey(Schema.String),
                    protocol: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    rps: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'Single or distributed load generators' }),
          ),
          duration: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Length of time the endpoint will be under load',
            }),
          ),
          id: Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          name: Schema.optionalKey(Schema.String),
          smp_version: Schema.optionalKey(Schema.String.annotate({ description: 'Spec version' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/prefs/perf',
    describeRoute({
      description: 'Used for deleting load test preferences',
      operationId: 'idDeleteLoadPreferences',
      responses: { '200': { description: '' } },
      summary: 'Handle DELETE request for load test preferences',
      tags: ['UserAPI'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/schedules',
    describeRoute({
      description: 'Returns the list of all the schedules saved by the current user',
      operationId: 'idGetSchedules',
      responses: { '200': SchedulesResponseWrapperResponse },
      summary: 'Handle GET reqeuest for Schedules',
      tags: ['SchedulesAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/schedules',
    describeRoute({
      description: "Save schedule using the current provider's persistence mechanism",
      operationId: 'idPostSchedules',
      responses: { '200': SingleScheduleResponseWrapperResponse },
      summary: 'Handle POST reqeuest for Schedules',
      tags: ['SchedulesAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/schedules/:id',
    describeRoute({
      description: 'Fetches and returns the schedule with the given id',
      operationId: 'idGetSingleSchedule',
      responses: { '200': SingleScheduleResponseWrapperResponse },
      summary: 'Handle GET reqeuest for Schedules',
      tags: ['SchedulesAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/schedules/:id',
    describeRoute({
      description: 'Deletes a schedule with the given id',
      operationId: 'idDeleteSchedules',
      responses: { '200': SchedulesResponseWrapperResponse },
      summary: 'Handle DELETE reqeuest for Schedules',
      tags: ['SchedulesAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/token',
    describeRoute({
      description: 'Returns token from the actual provider in a file\nresposese:\n200:',
      operationId: 'idGetTokenProvider',
      responses: { default: { description: 'Default response' } },
      summary: 'Handle GET request for tokens',
      tags: ['UserAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/token',
    describeRoute({
      description: 'Receives token from the actual provider\nresposese:\n200:',
      operationId: 'idPostTokenProvider',
      responses: { default: { description: 'Default response' } },
      summary: 'Handle POST request for tokens',
      tags: ['UserAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
