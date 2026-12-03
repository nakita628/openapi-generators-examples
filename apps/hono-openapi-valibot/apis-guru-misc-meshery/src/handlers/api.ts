import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('form', v.partial(v.object({ 'Upload Yaml/Yml File': v.file() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
    validator('param', v.object({ id: v.string() })),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
    validator('param', v.object({ type: v.string() })),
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
    validator('param', v.object({ type: v.string() })),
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
    validator('form', v.partial(v.object({ 'Upload Yaml/Yml File': v.file() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
    validator('json', PerformanceTestConfigSchema),
    validator(
      'form',
      v.partial(
        v.object({
          clients: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    body: v.string(),
                    connections: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    content_type: v.string(),
                    cookies: v.record(v.string(), v.string()),
                    endpoint_urls: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    headers: v.record(v.string(), v.string()),
                    internal: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    load_generator: v.string(),
                    protocol: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    rps: v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                  }),
                ),
              ),
            ),
            v.description('Single or distributed load generators'),
          ),
          duration: v.pipe(
            v.string(),
            v.description('Length of time the endpoint will be under load'),
          ),
          id: v.string(),
          labels: v.record(v.string(), v.string()),
          name: v.string(),
          smp_version: v.pipe(v.string(), v.description('Spec version')),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('query', v.partial(v.object({ provider: v.string() }))),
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
    validator('json', v.string()),
    validator('form', v.string()),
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
    validator('query', v.partial(v.object({ adapter: v.string() }))),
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
      v.partial(
        v.object({
          adapter: v.string(),
          query: v.string(),
          customBody: v.string(),
          namespace: v.string(),
          deleteOp: v.string(),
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
    validator('query', v.partial(v.object({ adapter: v.string() }))),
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
    validator('json', v.array(SelectedGrafanaConfigSchema)),
    validator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                board: v.pipe(
                  v.partial(
                    v.object({
                      org_id: v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(0n),
                        v.maxValue(18446744073709551615n),
                      ),
                      panels: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.partial(
                            v.object({
                              alert: v.partial(
                                v.object({
                                  alertRuleTags: v.record(v.string(), v.string()),
                                  conditions: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.partial(
                                        v.object({
                                          evaluator: v.partial(
                                            v.object({
                                              params: v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                ),
                                                v.array(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number' }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                  ),
                                                ),
                                              ),
                                              type: v.string(),
                                            }),
                                          ),
                                          operator: AlertOperatorSchema,
                                          query: v.partial(
                                            v.object({
                                              params: v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                ),
                                                v.array(v.string()),
                                              ),
                                            }),
                                          ),
                                          reducer: v.partial(
                                            v.object({
                                              params: v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                ),
                                                v.array(v.string()),
                                              ),
                                              type: v.string(),
                                            }),
                                          ),
                                          type: v.string(),
                                        }),
                                      ),
                                    ),
                                  ),
                                  executionErrorState: v.string(),
                                  for: v.string(),
                                  frequency: v.string(),
                                  handler: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  message: v.string(),
                                  name: v.string(),
                                  noDataState: v.string(),
                                  notifications: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.pipe(
                                        v.partial(
                                          v.object({
                                            disableResolveMessage: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            frequency: v.string(),
                                            id: v.pipe(
                                              v.string(),
                                              v.regex(/^-?\d+$/),
                                              v.transform((input) => BigInt(input)),
                                              v.minValue(-9223372036854775808n),
                                              v.maxValue(9223372036854775807n),
                                            ),
                                            isDefault: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            name: v.string(),
                                            sendReminder: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            settings: v.object({}),
                                            type: v.string(),
                                            uid: v.string(),
                                          }),
                                        ),
                                        v.description(
                                          'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                        ),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              aliasColors: v.object({}),
                              bars: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              cards: v.partial(
                                v.object({
                                  cardPadding: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  cardRound: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                }),
                              ),
                              collapsed: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              color: v.partial(
                                v.object({
                                  cardColor: v.string(),
                                  colorScale: v.string(),
                                  colorScheme: v.string(),
                                  exponent: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  max: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  min: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  mode: v.string(),
                                }),
                              ),
                              colorBackground: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              colorValue: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              colors: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.string()),
                              ),
                              columns: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(ColumnSchema),
                              ),
                              content: v.string(),
                              dashLength: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              dashboardTags: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.string()),
                              ),
                              dashes: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              dataFormat: v.string(),
                              datasource: v.string(),
                              decimals: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              description: v.string(),
                              editable: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              error: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              fieldConfig: v.partial(
                                v.object({
                                  defaults: v.partial(
                                    v.object({
                                      threshold: v.partial(
                                        v.object({
                                          mode: v.string(),
                                          steps: v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(
                                              v.partial(
                                                v.object({ color: v.string(), value: v.string() }),
                                              ),
                                            ),
                                          ),
                                        }),
                                      ),
                                      unit: v.string(),
                                    }),
                                  ),
                                }),
                              ),
                              fill: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              folderId: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              format: v.string(),
                              gauge: v.pipe(
                                v.partial(
                                  v.object({
                                    maxValue: v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({
                                        type: 'number',
                                        minimum: -3.4028234663852886e38,
                                        maximum: 3.4028234663852886e38,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                      v.minValue(-3.4028234663852886e38),
                                      v.maxValue(3.4028234663852886e38),
                                    ),
                                    minValue: v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({
                                        type: 'number',
                                        minimum: -3.4028234663852886e38,
                                        maximum: 3.4028234663852886e38,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                      v.minValue(-3.4028234663852886e38),
                                      v.maxValue(3.4028234663852886e38),
                                    ),
                                    show: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    thresholdLabels: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    thresholdMarkers: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('for a stat'),
                              ),
                              gridPos: v.partial(
                                v.object({
                                  h: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  w: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  x: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  y: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                }),
                              ),
                              headings: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              height: v.object({}),
                              hideTimeOverride: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              hideZeroBuckets: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              highlightCards: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              id: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              isNew: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              leftYAxisLabel: v.string(),
                              legend: v.pipe(
                                v.partial(
                                  v.object({
                                    alignAsTable: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    avg: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    current: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    hideEmpty: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    hideZero: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    max: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    min: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    rightSide: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    show: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    sideWidth: v.pipe(
                                      v.string(),
                                      v.regex(/^-?\d+$/),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(0n),
                                      v.maxValue(18446744073709551615n),
                                    ),
                                    total: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    values: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('for a graph panel'),
                              ),
                              limit: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              lines: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              linewidth: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              links: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.partial(
                                    v.object({
                                      asDropdown: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      dashUri: v.string(),
                                      dashboard: v.string(),
                                      icon: v.string(),
                                      includeVars: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      keepTime: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      params: v.string(),
                                      tags: v.pipe(
                                        v.unknown(),
                                        v.transform((input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        ),
                                        v.array(v.string()),
                                      ),
                                      targetBlank: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      title: v.string(),
                                      tooltip: v.string(),
                                      type: v.string(),
                                      url: v.string(),
                                    }),
                                  ),
                                ),
                              ),
                              mappingType: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              mappingTypes: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.partial(
                                    v.object({
                                      name: v.string(),
                                      value: v.pipe(
                                        v.string(),
                                        v.regex(/^-?\d+$/),
                                        v.transform((input) => BigInt(input)),
                                        v.minValue(-9223372036854775808n),
                                        v.maxValue(9223372036854775807n),
                                      ),
                                    }),
                                  ),
                                ),
                              ),
                              maxDataPoints: v.partial(
                                v.object({
                                  Valid: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  Value: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                }),
                              ),
                              minSpan: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              mode: v.string(),
                              nameFilter: v.string(),
                              nullPointMode: v.string(),
                              onlyAlertsOnDashboard: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              options: v.partial(
                                v.object({
                                  colorMode: v.string(),
                                  content: v.string(),
                                  displayMode: v.string(),
                                  graphMode: v.string(),
                                  justifyMode: v.string(),
                                  mode: v.string(),
                                  orientation: v.string(),
                                  reduceOptions: v.partial(
                                    v.object({
                                      calcs: v.pipe(
                                        v.unknown(),
                                        v.transform((input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        ),
                                        v.array(v.string()),
                                      ),
                                      fields: v.string(),
                                      values: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                    }),
                                  ),
                                  textMode: v.string(),
                                }),
                              ),
                              pageSize: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              panels: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(PanelSchema),
                              ),
                              percentage: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              pointradius: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              points: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              postfix: v.string(),
                              postfixFontSize: v.string(),
                              prefix: v.string(),
                              prefixFontSize: v.string(),
                              query: v.string(),
                              rangeMaps: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(RangeMapSchema),
                              ),
                              recent: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              renderer: v.string(),
                              repeat: v.string(),
                              repeatPanelId: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(0n),
                                  v.maxValue(18446744073709551615n),
                                ),
                                v.description(
                                  'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                                ),
                              ),
                              reverseYBuckets: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              rightYAxisLabel: v.string(),
                              scopedVars: v.record(
                                v.string(),
                                v.partial(
                                  v.object({
                                    selected: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    text: v.string(),
                                    value: v.string(),
                                  }),
                                ),
                              ),
                              scroll: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              search: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              seriesOverrides: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        alias: v.string(),
                                        bars: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        color: v.string(),
                                        dashes: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        fill: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        fillBelowTo: v.string(),
                                        legend: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        lines: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        linewidth: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        nullPointMode: v.string(),
                                        stack: v.partial(
                                          v.object({
                                            Flag: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            Value: v.string(),
                                          }),
                                        ),
                                        transform: v.string(),
                                        yaxis: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        zindex: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                      }),
                                    ),
                                    v.description('for a graph panel'),
                                  ),
                                ),
                              ),
                              show: v.string(),
                              showHeader: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              sort: v.pipe(
                                v.partial(
                                  v.object({
                                    col: v.pipe(
                                      v.string(),
                                      v.regex(/^-?\d+$/),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    desc: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('for a graph panel'),
                              ),
                              sortOrder: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              spaceLength: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              span: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              sparkline: v.pipe(
                                v.partial(
                                  v.object({
                                    fillColor: v.string(),
                                    full: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    lineColor: v.string(),
                                    show: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    ymax: v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({ type: 'number' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                    ),
                                    ymin: v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({ type: 'number' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                    ),
                                  }),
                                ),
                                v.description('for a stat'),
                              ),
                              stack: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              starred: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              stateFilter: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.string()),
                              ),
                              steppedLine: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              styles: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        alias: v.string(),
                                        colorMode: v.string(),
                                        colors: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                        dateFormat: v.string(),
                                        decimals: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(0n),
                                          v.maxValue(18446744073709551615n),
                                        ),
                                        link: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        linkTargetBlank: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        linkTooltip: v.string(),
                                        linkUrl: v.string(),
                                        mappingType: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        pattern: v.string(),
                                        thresholds: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                        type: v.string(),
                                        unit: v.string(),
                                        valueMaps: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(ValueMapSchema),
                                        ),
                                      }),
                                    ),
                                    v.description('for a table'),
                                  ),
                                ),
                              ),
                              tags: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.string()),
                              ),
                              targets: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        alias: v.string(),
                                        aliasBy: v.string(),
                                        alignOptions: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.pipe(
                                              v.partial(
                                                v.object({
                                                  expanded: v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                    ),
                                                    v.transform((input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    ),
                                                  ),
                                                  label: v.string(),
                                                  options: v.pipe(
                                                    v.unknown(),
                                                    v.transform((input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    ),
                                                    v.array(
                                                      v.pipe(
                                                        v.partial(
                                                          v.object({
                                                            label: v.string(),
                                                            metricKinds: v.pipe(
                                                              v.unknown(),
                                                              v.transform((input) =>
                                                                input === undefined ||
                                                                Array.isArray(input)
                                                                  ? input
                                                                  : [input],
                                                              ),
                                                              v.array(v.string()),
                                                            ),
                                                            text: v.string(),
                                                            value: v.string(),
                                                            valueTypes: v.pipe(
                                                              v.unknown(),
                                                              v.transform((input) =>
                                                                input === undefined ||
                                                                Array.isArray(input)
                                                                  ? input
                                                                  : [input],
                                                              ),
                                                              v.array(v.string()),
                                                            ),
                                                          }),
                                                        ),
                                                        v.description(
                                                          'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                        ),
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                              ),
                                            ),
                                          ),
                                        ),
                                        alignmentPeriod: v.string(),
                                        bucketAggs: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.partial(
                                              v.object({
                                                field: v.string(),
                                                id: v.string(),
                                                settings: v.partial(
                                                  v.object({
                                                    interval: v.string(),
                                                    min_doc_count: v.object({}),
                                                    order: v.string(),
                                                    orderBy: v.string(),
                                                    size: v.string(),
                                                  }),
                                                ),
                                                type: v.string(),
                                              }),
                                            ),
                                          ),
                                        ),
                                        crossSeriesReducer: v.string(),
                                        datasource: v.string(),
                                        dimensions: v.record(v.string(), v.string()),
                                        dsType: v.pipe(
                                          v.string(),
                                          v.description('For Elasticsearch'),
                                        ),
                                        expr: v.pipe(v.string(), v.description('For Prometheus')),
                                        filters: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                        format: v.string(),
                                        group: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.partial(
                                              v.object({
                                                params: v.pipe(
                                                  v.unknown(),
                                                  v.transform((input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  ),
                                                  v.array(v.string()),
                                                ),
                                                type: v.string(),
                                              }),
                                            ),
                                          ),
                                        ),
                                        groupBys: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                        hide: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        instant: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        interval: v.string(),
                                        intervalFactor: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        legendFormat: v.string(),
                                        measurement: v.pipe(
                                          v.string(),
                                          v.description('For InfluxDB'),
                                        ),
                                        metricColumn: v.string(),
                                        metricKind: v.string(),
                                        metricName: v.string(),
                                        metricType: v.string(),
                                        metrics: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.partial(
                                              v.object({
                                                field: v.string(),
                                                id: v.string(),
                                                type: v.string(),
                                              }),
                                            ),
                                          ),
                                        ),
                                        namespace: v.pipe(
                                          v.string(),
                                          v.description('For CloudWatch'),
                                        ),
                                        perSeriesAligner: v.string(),
                                        period: v.string(),
                                        projectName: v.pipe(
                                          v.string(),
                                          v.description(
                                            'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                          ),
                                        ),
                                        query: v.string(),
                                        rawQuery: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        rawSql: v.string(),
                                        refId: v.string(),
                                        region: v.string(),
                                        select: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.pipe(
                                              v.unknown(),
                                              v.transform((input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              ),
                                              v.array(
                                                v.partial(
                                                  v.object({
                                                    params: v.pipe(
                                                      v.unknown(),
                                                      v.transform((input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      ),
                                                      v.array(v.string()),
                                                    ),
                                                    type: v.string(),
                                                  }),
                                                ),
                                              ),
                                            ),
                                          ),
                                        ),
                                        statistics: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                        step: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        table: v.pipe(v.string(), v.description('For PostgreSQL')),
                                        target: v.pipe(v.string(), v.description('For Graphite')),
                                        timeColumn: v.string(),
                                        timeField: v.string(),
                                        valueType: v.string(),
                                        where: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.partial(
                                              v.object({
                                                datatype: v.string(),
                                                name: v.string(),
                                                params: v.pipe(
                                                  v.unknown(),
                                                  v.transform((input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  ),
                                                  v.array(v.string()),
                                                ),
                                                type: v.string(),
                                              }),
                                            ),
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('for an any panel'),
                                  ),
                                ),
                              ),
                              thresholds: v.string(),
                              timeFrom: v.string(),
                              timeShift: v.string(),
                              title: v.string(),
                              tooltip: v.partial(
                                v.object({
                                  msResolution: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  shared: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  sort: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  value_type: v.string(),
                                }),
                              ),
                              tooltipDecimals: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              transform: v.string(),
                              transparent: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              type: v.string(),
                              valueFontSize: v.string(),
                              valueMaps: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(ValueMapSchema),
                              ),
                              valueName: v.string(),
                              'x-axis': v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              xAxis: v.partial(
                                v.object({
                                  show: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                }),
                              ),
                              xBucketNumber: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                              xBucketSize: v.string(),
                              xaxis: v.pipe(
                                v.partial(
                                  v.object({
                                    decimals: v.pipe(
                                      v.string(),
                                      v.regex(/^-?\d+$/),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    format: v.string(),
                                    label: v.string(),
                                    logBase: v.pipe(
                                      v.string(),
                                      v.regex(/^-?\d+$/),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    max: v.partial(
                                      v.object({
                                        Valid: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        Value: v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                          v.metadata({ type: 'number' }),
                                          v.transform((input) => Number(input)),
                                          v.number(),
                                          v.finite(),
                                        ),
                                      }),
                                    ),
                                    min: v.partial(
                                      v.object({
                                        Valid: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        Value: v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                          v.metadata({ type: 'number' }),
                                          v.transform((input) => Number(input)),
                                          v.number(),
                                          v.finite(),
                                        ),
                                      }),
                                    ),
                                    show: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('for a graph panel'),
                              ),
                              'y-axis': v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              yAxis: v.partial(
                                v.object({
                                  decimals: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  format: v.string(),
                                  logBase: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  max: v.string(),
                                  min: v.string(),
                                  show: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  splitFactor: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                }),
                              ),
                              yBucketBound: v.string(),
                              yBucketNumber: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                              yBucketSize: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                              y_formats: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.string()),
                              ),
                              yaxes: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        decimals: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        format: v.string(),
                                        label: v.string(),
                                        logBase: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        max: v.partial(
                                          v.object({
                                            Valid: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            Value: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                              ),
                                              v.metadata({ type: 'number' }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.finite(),
                                            ),
                                          }),
                                        ),
                                        min: v.partial(
                                          v.object({
                                            Valid: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            Value: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                              ),
                                              v.metadata({ type: 'number' }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.finite(),
                                            ),
                                          }),
                                        ),
                                        show: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('for a graph panel'),
                                  ),
                                ),
                              ),
                            }),
                          ),
                        ),
                      ),
                      slug: v.string(),
                      template_vars: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                datasource: v.pipe(
                                  v.partial(
                                    v.object({
                                      id: v.pipe(
                                        v.string(),
                                        v.regex(/^-?\d+$/),
                                        v.transform((input) => BigInt(input)),
                                        v.minValue(0n),
                                        v.maxValue(18446744073709551615n),
                                      ),
                                      name: v.string(),
                                    }),
                                  ),
                                  v.description(
                                    'GrafanaDataSource represents a Grafana datasource like Prometheus',
                                  ),
                                ),
                                hide: v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                name: v.string(),
                                query: v.string(),
                                value: v.object({}),
                              }),
                            ),
                            v.description(
                              'GrafanaTemplateVars represents template variables in a bboard',
                            ),
                          ),
                        ),
                      ),
                      title: v.string(),
                      uid: v.string(),
                      uri: v.string(),
                    }),
                  ),
                  v.description('GrafanaBoard represents a Grafana board'),
                ),
                panels: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        alert: v.partial(
                          v.object({
                            alertRuleTags: v.record(v.string(), v.string()),
                            conditions: v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.partial(
                                  v.object({
                                    evaluator: v.partial(
                                      v.object({
                                        params: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                              ),
                                              v.metadata({ type: 'number' }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.finite(),
                                            ),
                                          ),
                                        ),
                                        type: v.string(),
                                      }),
                                    ),
                                    operator: AlertOperatorSchema,
                                    query: v.partial(
                                      v.object({
                                        params: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                      }),
                                    ),
                                    reducer: v.partial(
                                      v.object({
                                        params: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                        type: v.string(),
                                      }),
                                    ),
                                    type: v.string(),
                                  }),
                                ),
                              ),
                            ),
                            executionErrorState: v.string(),
                            for: v.string(),
                            frequency: v.string(),
                            handler: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            message: v.string(),
                            name: v.string(),
                            noDataState: v.string(),
                            notifications: v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      disableResolveMessage: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      frequency: v.string(),
                                      id: v.pipe(
                                        v.string(),
                                        v.regex(/^-?\d+$/),
                                        v.transform((input) => BigInt(input)),
                                        v.minValue(-9223372036854775808n),
                                        v.maxValue(9223372036854775807n),
                                      ),
                                      isDefault: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      name: v.string(),
                                      sendReminder: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      settings: v.object({}),
                                      type: v.string(),
                                      uid: v.string(),
                                    }),
                                  ),
                                  v.description(
                                    'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                  ),
                                ),
                              ),
                            ),
                          }),
                        ),
                        aliasColors: v.object({}),
                        bars: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        cards: v.partial(
                          v.object({
                            cardPadding: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            cardRound: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          }),
                        ),
                        collapsed: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        color: v.partial(
                          v.object({
                            cardColor: v.string(),
                            colorScale: v.string(),
                            colorScheme: v.string(),
                            exponent: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            max: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            min: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            mode: v.string(),
                          }),
                        ),
                        colorBackground: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        colorValue: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        colors: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        columns: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(ColumnSchema),
                        ),
                        content: v.string(),
                        dashLength: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(0n),
                          v.maxValue(18446744073709551615n),
                        ),
                        dashboardTags: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        dashes: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        dataFormat: v.string(),
                        datasource: v.string(),
                        decimals: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        description: v.string(),
                        editable: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        error: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        fieldConfig: v.partial(
                          v.object({
                            defaults: v.partial(
                              v.object({
                                threshold: v.partial(
                                  v.object({
                                    mode: v.string(),
                                    steps: v.pipe(
                                      v.unknown(),
                                      v.transform((input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      ),
                                      v.array(
                                        v.partial(
                                          v.object({ color: v.string(), value: v.string() }),
                                        ),
                                      ),
                                    ),
                                  }),
                                ),
                                unit: v.string(),
                              }),
                            ),
                          }),
                        ),
                        fill: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        folderId: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        format: v.string(),
                        gauge: v.pipe(
                          v.partial(
                            v.object({
                              maxValue: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              minValue: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              show: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              thresholdLabels: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              thresholdMarkers: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            }),
                          ),
                          v.description('for a stat'),
                        ),
                        gridPos: v.partial(
                          v.object({
                            h: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            w: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            x: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            y: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                          }),
                        ),
                        headings: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        height: v.object({}),
                        hideTimeOverride: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        hideZeroBuckets: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        highlightCards: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(0n),
                          v.maxValue(18446744073709551615n),
                        ),
                        isNew: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        leftYAxisLabel: v.string(),
                        legend: v.pipe(
                          v.partial(
                            v.object({
                              alignAsTable: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              avg: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              current: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              hideEmpty: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              hideZero: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              max: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              min: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              rightSide: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              show: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              sideWidth: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              total: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              values: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            }),
                          ),
                          v.description('for a graph panel'),
                        ),
                        limit: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        lines: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        linewidth: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(0n),
                          v.maxValue(18446744073709551615n),
                        ),
                        links: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.partial(
                              v.object({
                                asDropdown: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                dashUri: v.string(),
                                dashboard: v.string(),
                                icon: v.string(),
                                includeVars: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                keepTime: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                params: v.string(),
                                tags: v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(v.string()),
                                ),
                                targetBlank: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                title: v.string(),
                                tooltip: v.string(),
                                type: v.string(),
                                url: v.string(),
                              }),
                            ),
                          ),
                        ),
                        mappingType: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(0n),
                          v.maxValue(18446744073709551615n),
                        ),
                        mappingTypes: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.partial(
                              v.object({
                                name: v.string(),
                                value: v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                              }),
                            ),
                          ),
                        ),
                        maxDataPoints: v.partial(
                          v.object({
                            Valid: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            Value: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                          }),
                        ),
                        minSpan: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        mode: v.string(),
                        nameFilter: v.string(),
                        nullPointMode: v.string(),
                        onlyAlertsOnDashboard: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        options: v.partial(
                          v.object({
                            colorMode: v.string(),
                            content: v.string(),
                            displayMode: v.string(),
                            graphMode: v.string(),
                            justifyMode: v.string(),
                            mode: v.string(),
                            orientation: v.string(),
                            reduceOptions: v.partial(
                              v.object({
                                calcs: v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(v.string()),
                                ),
                                fields: v.string(),
                                values: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                              }),
                            ),
                            textMode: v.string(),
                          }),
                        ),
                        pageSize: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(0n),
                          v.maxValue(18446744073709551615n),
                        ),
                        panels: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(PanelSchema),
                        ),
                        percentage: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        pointradius: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        points: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        postfix: v.string(),
                        postfixFontSize: v.string(),
                        prefix: v.string(),
                        prefixFontSize: v.string(),
                        query: v.string(),
                        rangeMaps: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(RangeMapSchema),
                        ),
                        recent: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        renderer: v.string(),
                        repeat: v.string(),
                        repeatPanelId: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                          ),
                          v.description(
                            'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                          ),
                        ),
                        reverseYBuckets: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        rightYAxisLabel: v.string(),
                        scopedVars: v.record(
                          v.string(),
                          v.partial(
                            v.object({
                              selected: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              text: v.string(),
                              value: v.string(),
                            }),
                          ),
                        ),
                        scroll: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        search: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        seriesOverrides: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  alias: v.string(),
                                  bars: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  color: v.string(),
                                  dashes: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  fill: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  fillBelowTo: v.string(),
                                  legend: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  lines: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  linewidth: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  nullPointMode: v.string(),
                                  stack: v.partial(
                                    v.object({
                                      Flag: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      Value: v.string(),
                                    }),
                                  ),
                                  transform: v.string(),
                                  yaxis: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  zindex: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                }),
                              ),
                              v.description('for a graph panel'),
                            ),
                          ),
                        ),
                        show: v.string(),
                        showHeader: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        sort: v.pipe(
                          v.partial(
                            v.object({
                              col: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              desc: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            }),
                          ),
                          v.description('for a graph panel'),
                        ),
                        sortOrder: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        spaceLength: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(0n),
                          v.maxValue(18446744073709551615n),
                        ),
                        span: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        sparkline: v.pipe(
                          v.partial(
                            v.object({
                              fillColor: v.string(),
                              full: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              lineColor: v.string(),
                              show: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              ymax: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                              ymin: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            }),
                          ),
                          v.description('for a stat'),
                        ),
                        stack: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        starred: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        stateFilter: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        steppedLine: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        styles: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  alias: v.string(),
                                  colorMode: v.string(),
                                  colors: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(v.string()),
                                  ),
                                  dateFormat: v.string(),
                                  decimals: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(0n),
                                    v.maxValue(18446744073709551615n),
                                  ),
                                  link: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  linkTargetBlank: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  linkTooltip: v.string(),
                                  linkUrl: v.string(),
                                  mappingType: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  pattern: v.string(),
                                  thresholds: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(v.string()),
                                  ),
                                  type: v.string(),
                                  unit: v.string(),
                                  valueMaps: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(ValueMapSchema),
                                  ),
                                }),
                              ),
                              v.description('for a table'),
                            ),
                          ),
                        ),
                        tags: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        targets: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  alias: v.string(),
                                  aliasBy: v.string(),
                                  alignOptions: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.pipe(
                                        v.partial(
                                          v.object({
                                            expanded: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            label: v.string(),
                                            options: v.pipe(
                                              v.unknown(),
                                              v.transform((input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              ),
                                              v.array(
                                                v.pipe(
                                                  v.partial(
                                                    v.object({
                                                      label: v.string(),
                                                      metricKinds: v.pipe(
                                                        v.unknown(),
                                                        v.transform((input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        ),
                                                        v.array(v.string()),
                                                      ),
                                                      text: v.string(),
                                                      value: v.string(),
                                                      valueTypes: v.pipe(
                                                        v.unknown(),
                                                        v.transform((input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        ),
                                                        v.array(v.string()),
                                                      ),
                                                    }),
                                                  ),
                                                  v.description(
                                                    'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                  ),
                                                ),
                                              ),
                                            ),
                                          }),
                                        ),
                                        v.description(
                                          'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                        ),
                                      ),
                                    ),
                                  ),
                                  alignmentPeriod: v.string(),
                                  bucketAggs: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.partial(
                                        v.object({
                                          field: v.string(),
                                          id: v.string(),
                                          settings: v.partial(
                                            v.object({
                                              interval: v.string(),
                                              min_doc_count: v.object({}),
                                              order: v.string(),
                                              orderBy: v.string(),
                                              size: v.string(),
                                            }),
                                          ),
                                          type: v.string(),
                                        }),
                                      ),
                                    ),
                                  ),
                                  crossSeriesReducer: v.string(),
                                  datasource: v.string(),
                                  dimensions: v.record(v.string(), v.string()),
                                  dsType: v.pipe(v.string(), v.description('For Elasticsearch')),
                                  expr: v.pipe(v.string(), v.description('For Prometheus')),
                                  filters: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(v.string()),
                                  ),
                                  format: v.string(),
                                  group: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.partial(
                                        v.object({
                                          params: v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(v.string()),
                                          ),
                                          type: v.string(),
                                        }),
                                      ),
                                    ),
                                  ),
                                  groupBys: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(v.string()),
                                  ),
                                  hide: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  instant: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  interval: v.string(),
                                  intervalFactor: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  legendFormat: v.string(),
                                  measurement: v.pipe(v.string(), v.description('For InfluxDB')),
                                  metricColumn: v.string(),
                                  metricKind: v.string(),
                                  metricName: v.string(),
                                  metricType: v.string(),
                                  metrics: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.partial(
                                        v.object({
                                          field: v.string(),
                                          id: v.string(),
                                          type: v.string(),
                                        }),
                                      ),
                                    ),
                                  ),
                                  namespace: v.pipe(v.string(), v.description('For CloudWatch')),
                                  perSeriesAligner: v.string(),
                                  period: v.string(),
                                  projectName: v.pipe(
                                    v.string(),
                                    v.description(
                                      'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                    ),
                                  ),
                                  query: v.string(),
                                  rawQuery: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  rawSql: v.string(),
                                  refId: v.string(),
                                  region: v.string(),
                                  select: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.pipe(
                                        v.unknown(),
                                        v.transform((input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        ),
                                        v.array(
                                          v.partial(
                                            v.object({
                                              params: v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                ),
                                                v.array(v.string()),
                                              ),
                                              type: v.string(),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                  statistics: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(v.string()),
                                  ),
                                  step: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  table: v.pipe(v.string(), v.description('For PostgreSQL')),
                                  target: v.pipe(v.string(), v.description('For Graphite')),
                                  timeColumn: v.string(),
                                  timeField: v.string(),
                                  valueType: v.string(),
                                  where: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.partial(
                                        v.object({
                                          datatype: v.string(),
                                          name: v.string(),
                                          params: v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(v.string()),
                                          ),
                                          type: v.string(),
                                        }),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              v.description('for an any panel'),
                            ),
                          ),
                        ),
                        thresholds: v.string(),
                        timeFrom: v.string(),
                        timeShift: v.string(),
                        title: v.string(),
                        tooltip: v.partial(
                          v.object({
                            msResolution: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            shared: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            sort: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            value_type: v.string(),
                          }),
                        ),
                        tooltipDecimals: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        transform: v.string(),
                        transparent: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        type: v.string(),
                        valueFontSize: v.string(),
                        valueMaps: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(ValueMapSchema),
                        ),
                        valueName: v.string(),
                        'x-axis': v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        xAxis: v.partial(
                          v.object({
                            show: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                          }),
                        ),
                        xBucketNumber: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        xBucketSize: v.string(),
                        xaxis: v.pipe(
                          v.partial(
                            v.object({
                              decimals: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              format: v.string(),
                              label: v.string(),
                              logBase: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              max: v.partial(
                                v.object({
                                  Valid: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  Value: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                }),
                              ),
                              min: v.partial(
                                v.object({
                                  Valid: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  Value: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                }),
                              ),
                              show: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            }),
                          ),
                          v.description('for a graph panel'),
                        ),
                        'y-axis': v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        yAxis: v.partial(
                          v.object({
                            decimals: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            format: v.string(),
                            logBase: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            max: v.string(),
                            min: v.string(),
                            show: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            splitFactor: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          }),
                        ),
                        yBucketBound: v.string(),
                        yBucketNumber: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        yBucketSize: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        y_formats: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        yaxes: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  decimals: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  format: v.string(),
                                  label: v.string(),
                                  logBase: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  max: v.partial(
                                    v.object({
                                      Valid: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      Value: v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                        v.metadata({ type: 'number' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.finite(),
                                      ),
                                    }),
                                  ),
                                  min: v.partial(
                                    v.object({
                                      Valid: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      Value: v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                        v.metadata({ type: 'number' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.finite(),
                                      ),
                                    }),
                                  ),
                                  show: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                }),
                              ),
                              v.description('for a graph panel'),
                            ),
                          ),
                        ),
                      }),
                    ),
                  ),
                ),
                templateVars: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              }),
            ),
            v.description(
              'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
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
    validator('json', v.string()),
    validator('form', v.string()),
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
    validator('query', v.partial(v.object({ dashboardSearch: v.string() }))),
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
    validator('json', GrafanaConfigParamsSchema),
    validator('form', GrafanaConfigParamsSchema),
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
    validator('json', PerformanceProfileParametersSchema),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            concurrent_request: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('number of concurrent requests'),
            ),
            duration: v.pipe(v.string(), v.description('duration of tests e.g. 30s')),
            endpoints: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('array of urls of performance results'),
            ),
            load_generators: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('array of load generators'),
            ),
            name: v.pipe(v.string(), v.description('name of performance profile')),
            qps: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('qps in integer'),
            ),
            service_mesh: v.pipe(v.string(), v.description('service mesh for performance tests')),
          }),
        ),
        v.description(
          'PerformanceProfileParameters structs contains parameters to save a performance profile',
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
    validator('param', v.object({ id: v.string() })),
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
      v.partial(
        v.object({
          uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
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
    validator('json', PerformanceTestConfigSchema),
    validator(
      'form',
      v.partial(
        v.object({
          clients: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    body: v.string(),
                    connections: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    content_type: v.string(),
                    cookies: v.record(v.string(), v.string()),
                    endpoint_urls: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    headers: v.record(v.string(), v.string()),
                    internal: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    load_generator: v.string(),
                    protocol: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    rps: v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                  }),
                ),
              ),
            ),
            v.description('Single or distributed load generators'),
          ),
          duration: v.pipe(
            v.string(),
            v.description('Length of time the endpoint will be under load'),
          ),
          id: v.string(),
          labels: v.record(v.string(), v.string()),
          name: v.string(),
          smp_version: v.pipe(v.string(), v.description('Spec version')),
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
      v.partial(
        v.object({
          uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
