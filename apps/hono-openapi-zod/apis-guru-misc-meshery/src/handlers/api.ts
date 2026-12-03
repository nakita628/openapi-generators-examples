import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('form', z.object({ 'Upload Yaml/Yml File': z.file().exactOptional() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ type: z.string() })),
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
    validator('param', z.object({ type: z.string() })),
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
    validator('form', z.object({ 'Upload Yaml/Yml File': z.file().exactOptional() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
      z.object({
        clients: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                body: z.string().exactOptional(),
                connections: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                content_type: z.string().exactOptional(),
                cookies: z.record(z.string(), z.string()).exactOptional(),
                endpoint_urls: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                headers: z.record(z.string(), z.string()).exactOptional(),
                internal: z.stringbool().exactOptional(),
                load_generator: z.string().exactOptional(),
                protocol: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                rps: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
            ),
          )
          .meta({ description: 'Single or distributed load generators' })
          .exactOptional(),
        duration: z
          .string()
          .meta({ description: 'Length of time the endpoint will be under load' })
          .exactOptional(),
        id: z.string().exactOptional(),
        labels: z.record(z.string(), z.string()).exactOptional(),
        name: z.string().exactOptional(),
        smp_version: z.string().meta({ description: 'Spec version' }).exactOptional(),
      }),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('query', z.object({ provider: z.string().exactOptional() })),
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
    validator('json', z.string()),
    validator('form', z.string()),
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
    validator('query', z.object({ adapter: z.string().exactOptional() })),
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
      z.object({
        adapter: z.string().exactOptional(),
        query: z.string().exactOptional(),
        customBody: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        deleteOp: z.string().exactOptional(),
      }),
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
    validator('query', z.object({ adapter: z.string().exactOptional() })),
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
    validator('json', z.array(SelectedGrafanaConfigSchema)),
    validator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              board: z
                .object({
                  org_id: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                  panels: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          alert: z
                            .object({
                              alertRuleTags: z.record(z.string(), z.string()).exactOptional(),
                              conditions: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.object({
                                      evaluator: z
                                        .object({
                                          params: z
                                            .preprocess(
                                              (val) =>
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
                                              z.array(
                                                z.preprocess(
                                                  (val) =>
                                                    typeof val === 'string' &&
                                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                      val,
                                                    )
                                                      ? Number(val)
                                                      : val,
                                                  z.number(),
                                                ),
                                              ),
                                            )
                                            .exactOptional(),
                                          type: z.string().exactOptional(),
                                        })
                                        .exactOptional(),
                                      operator: AlertOperatorSchema.exactOptional(),
                                      query: z
                                        .object({
                                          params: z
                                            .preprocess(
                                              (val) =>
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
                                              z.array(z.string()),
                                            )
                                            .exactOptional(),
                                        })
                                        .exactOptional(),
                                      reducer: z
                                        .object({
                                          params: z
                                            .preprocess(
                                              (val) =>
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
                                              z.array(z.string()),
                                            )
                                            .exactOptional(),
                                          type: z.string().exactOptional(),
                                        })
                                        .exactOptional(),
                                      type: z.string().exactOptional(),
                                    }),
                                  ),
                                )
                                .exactOptional(),
                              executionErrorState: z.string().exactOptional(),
                              for: z.string().exactOptional(),
                              frequency: z.string().exactOptional(),
                              handler: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                              message: z.string().exactOptional(),
                              name: z.string().exactOptional(),
                              noDataState: z.string().exactOptional(),
                              notifications: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z
                                      .object({
                                        disableResolveMessage: z.stringbool().exactOptional(),
                                        frequency: z.string().exactOptional(),
                                        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                        isDefault: z.stringbool().exactOptional(),
                                        name: z.string().exactOptional(),
                                        sendReminder: z.stringbool().exactOptional(),
                                        settings: z.object({}).exactOptional(),
                                        type: z.string().exactOptional(),
                                        uid: z.string().exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                      }),
                                  ),
                                )
                                .exactOptional(),
                            })
                            .exactOptional(),
                          aliasColors: z.object({}).exactOptional(),
                          bars: z.stringbool().exactOptional(),
                          cards: z
                            .object({
                              cardPadding: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .exactOptional(),
                              cardRound: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .exactOptional(),
                            })
                            .exactOptional(),
                          collapsed: z.stringbool().exactOptional(),
                          color: z
                            .object({
                              cardColor: z.string().exactOptional(),
                              colorScale: z.string().exactOptional(),
                              colorScheme: z.string().exactOptional(),
                              exponent: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .exactOptional(),
                              max: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .exactOptional(),
                              min: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .exactOptional(),
                              mode: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          colorBackground: z.stringbool().exactOptional(),
                          colorValue: z.stringbool().exactOptional(),
                          colors: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .exactOptional(),
                          columns: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(ColumnSchema),
                            )
                            .exactOptional(),
                          content: z.string().exactOptional(),
                          dashLength: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                          dashboardTags: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .exactOptional(),
                          dashes: z.stringbool().exactOptional(),
                          dataFormat: z.string().exactOptional(),
                          datasource: z.string().exactOptional(),
                          decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          description: z.string().exactOptional(),
                          editable: z.stringbool().exactOptional(),
                          error: z.stringbool().exactOptional(),
                          fieldConfig: z
                            .object({
                              defaults: z
                                .object({
                                  threshold: z
                                    .object({
                                      mode: z.string().exactOptional(),
                                      steps: z
                                        .preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(
                                            z.object({
                                              color: z.string().exactOptional(),
                                              value: z.string().exactOptional(),
                                            }),
                                          ),
                                        )
                                        .exactOptional(),
                                    })
                                    .exactOptional(),
                                  unit: z.string().exactOptional(),
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          fill: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          folderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          format: z.string().exactOptional(),
                          gauge: z
                            .object({
                              maxValue: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.float32(),
                                )
                                .exactOptional(),
                              minValue: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.float32(),
                                )
                                .exactOptional(),
                              show: z.stringbool().exactOptional(),
                              thresholdLabels: z.stringbool().exactOptional(),
                              thresholdMarkers: z.stringbool().exactOptional(),
                            })
                            .meta({ description: 'for a stat' })
                            .exactOptional(),
                          gridPos: z
                            .object({
                              h: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                              w: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                              x: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                              y: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            })
                            .exactOptional(),
                          headings: z.stringbool().exactOptional(),
                          height: z.object({}).exactOptional(),
                          hideTimeOverride: z.stringbool().exactOptional(),
                          hideZeroBuckets: z.stringbool().exactOptional(),
                          highlightCards: z.stringbool().exactOptional(),
                          id: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                          isNew: z.stringbool().exactOptional(),
                          leftYAxisLabel: z.string().exactOptional(),
                          legend: z
                            .object({
                              alignAsTable: z.stringbool().exactOptional(),
                              avg: z.stringbool().exactOptional(),
                              current: z.stringbool().exactOptional(),
                              hideEmpty: z.stringbool().exactOptional(),
                              hideZero: z.stringbool().exactOptional(),
                              max: z.stringbool().exactOptional(),
                              min: z.stringbool().exactOptional(),
                              rightSide: z.stringbool().exactOptional(),
                              show: z.stringbool().exactOptional(),
                              sideWidth: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                              total: z.stringbool().exactOptional(),
                              values: z.stringbool().exactOptional(),
                            })
                            .meta({ description: 'for a graph panel' })
                            .exactOptional(),
                          limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          lines: z.stringbool().exactOptional(),
                          linewidth: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                          links: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z.object({
                                  asDropdown: z.stringbool().exactOptional(),
                                  dashUri: z.string().exactOptional(),
                                  dashboard: z.string().exactOptional(),
                                  icon: z.string().exactOptional(),
                                  includeVars: z.stringbool().exactOptional(),
                                  keepTime: z.stringbool().exactOptional(),
                                  params: z.string().exactOptional(),
                                  tags: z
                                    .preprocess(
                                      (val) =>
                                        val === undefined || Array.isArray(val) ? val : [val],
                                      z.array(z.string()),
                                    )
                                    .exactOptional(),
                                  targetBlank: z.stringbool().exactOptional(),
                                  title: z.string().exactOptional(),
                                  tooltip: z.string().exactOptional(),
                                  type: z.string().exactOptional(),
                                  url: z.string().exactOptional(),
                                }),
                              ),
                            )
                            .exactOptional(),
                          mappingType: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                          mappingTypes: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z.object({
                                  name: z.string().exactOptional(),
                                  value: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                }),
                              ),
                            )
                            .exactOptional(),
                          maxDataPoints: z
                            .object({
                              Valid: z.stringbool().exactOptional(),
                              Value: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            })
                            .exactOptional(),
                          minSpan: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.float32(),
                            )
                            .exactOptional(),
                          mode: z.string().exactOptional(),
                          nameFilter: z.string().exactOptional(),
                          nullPointMode: z.string().exactOptional(),
                          onlyAlertsOnDashboard: z.stringbool().exactOptional(),
                          options: z
                            .object({
                              colorMode: z.string().exactOptional(),
                              content: z.string().exactOptional(),
                              displayMode: z.string().exactOptional(),
                              graphMode: z.string().exactOptional(),
                              justifyMode: z.string().exactOptional(),
                              mode: z.string().exactOptional(),
                              orientation: z.string().exactOptional(),
                              reduceOptions: z
                                .object({
                                  calcs: z
                                    .preprocess(
                                      (val) =>
                                        val === undefined || Array.isArray(val) ? val : [val],
                                      z.array(z.string()),
                                    )
                                    .exactOptional(),
                                  fields: z.string().exactOptional(),
                                  values: z.stringbool().exactOptional(),
                                })
                                .exactOptional(),
                              textMode: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          pageSize: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                          panels: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(PanelSchema),
                            )
                            .exactOptional(),
                          percentage: z.stringbool().exactOptional(),
                          pointradius: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.float32(),
                            )
                            .exactOptional(),
                          points: z.stringbool().exactOptional(),
                          postfix: z.string().exactOptional(),
                          postfixFontSize: z.string().exactOptional(),
                          prefix: z.string().exactOptional(),
                          prefixFontSize: z.string().exactOptional(),
                          query: z.string().exactOptional(),
                          rangeMaps: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(RangeMapSchema),
                            )
                            .exactOptional(),
                          recent: z.stringbool().exactOptional(),
                          renderer: z.string().exactOptional(),
                          repeat: z.string().exactOptional(),
                          repeatPanelId: z.coerce
                            .bigint()
                            .pipe(z.uint64())
                            .meta({
                              description:
                                'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                            })
                            .exactOptional(),
                          reverseYBuckets: z.stringbool().exactOptional(),
                          rightYAxisLabel: z.string().exactOptional(),
                          scopedVars: z
                            .record(
                              z.string(),
                              z.object({
                                selected: z.stringbool().exactOptional(),
                                text: z.string().exactOptional(),
                                value: z.string().exactOptional(),
                              }),
                            )
                            .exactOptional(),
                          scroll: z.stringbool().exactOptional(),
                          search: z.stringbool().exactOptional(),
                          seriesOverrides: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z
                                  .object({
                                    alias: z.string().exactOptional(),
                                    bars: z.stringbool().exactOptional(),
                                    color: z.string().exactOptional(),
                                    dashes: z.stringbool().exactOptional(),
                                    fill: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                    fillBelowTo: z.string().exactOptional(),
                                    legend: z.stringbool().exactOptional(),
                                    lines: z.stringbool().exactOptional(),
                                    linewidth: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                    nullPointMode: z.string().exactOptional(),
                                    stack: z
                                      .object({
                                        Flag: z.stringbool().exactOptional(),
                                        Value: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    transform: z.string().exactOptional(),
                                    yaxis: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                    zindex: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                  })
                                  .meta({ description: 'for a graph panel' }),
                              ),
                            )
                            .exactOptional(),
                          show: z.string().exactOptional(),
                          showHeader: z.stringbool().exactOptional(),
                          sort: z
                            .object({
                              col: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                              desc: z.stringbool().exactOptional(),
                            })
                            .meta({ description: 'for a graph panel' })
                            .exactOptional(),
                          sortOrder: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          spaceLength: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                          span: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.float32(),
                            )
                            .exactOptional(),
                          sparkline: z
                            .object({
                              fillColor: z.string().exactOptional(),
                              full: z.stringbool().exactOptional(),
                              lineColor: z.string().exactOptional(),
                              show: z.stringbool().exactOptional(),
                              ymax: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .exactOptional(),
                              ymin: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .exactOptional(),
                            })
                            .meta({ description: 'for a stat' })
                            .exactOptional(),
                          stack: z.stringbool().exactOptional(),
                          starred: z.stringbool().exactOptional(),
                          stateFilter: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .exactOptional(),
                          steppedLine: z.stringbool().exactOptional(),
                          styles: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z
                                  .object({
                                    alias: z.string().exactOptional(),
                                    colorMode: z.string().exactOptional(),
                                    colors: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(z.string()),
                                      )
                                      .exactOptional(),
                                    dateFormat: z.string().exactOptional(),
                                    decimals: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                                    link: z.stringbool().exactOptional(),
                                    linkTargetBlank: z.stringbool().exactOptional(),
                                    linkTooltip: z.string().exactOptional(),
                                    linkUrl: z.string().exactOptional(),
                                    mappingType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                    pattern: z.string().exactOptional(),
                                    thresholds: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(z.string()),
                                      )
                                      .exactOptional(),
                                    type: z.string().exactOptional(),
                                    unit: z.string().exactOptional(),
                                    valueMaps: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(ValueMapSchema),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'for a table' }),
                              ),
                            )
                            .exactOptional(),
                          tags: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .exactOptional(),
                          targets: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z
                                  .object({
                                    alias: z.string().exactOptional(),
                                    aliasBy: z.string().exactOptional(),
                                    alignOptions: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(
                                          z
                                            .object({
                                              expanded: z.stringbool().exactOptional(),
                                              label: z.string().exactOptional(),
                                              options: z
                                                .preprocess(
                                                  (val) =>
                                                    val === undefined || Array.isArray(val)
                                                      ? val
                                                      : [val],
                                                  z.array(
                                                    z
                                                      .object({
                                                        label: z.string().exactOptional(),
                                                        metricKinds: z
                                                          .preprocess(
                                                            (val) =>
                                                              val === undefined ||
                                                              Array.isArray(val)
                                                                ? val
                                                                : [val],
                                                            z.array(z.string()),
                                                          )
                                                          .exactOptional(),
                                                        text: z.string().exactOptional(),
                                                        value: z.string().exactOptional(),
                                                        valueTypes: z
                                                          .preprocess(
                                                            (val) =>
                                                              val === undefined ||
                                                              Array.isArray(val)
                                                                ? val
                                                                : [val],
                                                            z.array(z.string()),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                      }),
                                                  ),
                                                )
                                                .exactOptional(),
                                            })
                                            .meta({
                                              description:
                                                'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                            }),
                                        ),
                                      )
                                      .exactOptional(),
                                    alignmentPeriod: z.string().exactOptional(),
                                    bucketAggs: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(
                                          z.object({
                                            field: z.string().exactOptional(),
                                            id: z.string().exactOptional(),
                                            settings: z
                                              .object({
                                                interval: z.string().exactOptional(),
                                                min_doc_count: z.object({}).exactOptional(),
                                                order: z.string().exactOptional(),
                                                orderBy: z.string().exactOptional(),
                                                size: z.string().exactOptional(),
                                              })
                                              .exactOptional(),
                                            type: z.string().exactOptional(),
                                          }),
                                        ),
                                      )
                                      .exactOptional(),
                                    crossSeriesReducer: z.string().exactOptional(),
                                    datasource: z.string().exactOptional(),
                                    dimensions: z.record(z.string(), z.string()).exactOptional(),
                                    dsType: z
                                      .string()
                                      .meta({ description: 'For Elasticsearch' })
                                      .exactOptional(),
                                    expr: z
                                      .string()
                                      .meta({ description: 'For Prometheus' })
                                      .exactOptional(),
                                    filters: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(z.string()),
                                      )
                                      .exactOptional(),
                                    format: z.string().exactOptional(),
                                    group: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(
                                          z.object({
                                            params: z
                                              .preprocess(
                                                (val) =>
                                                  val === undefined || Array.isArray(val)
                                                    ? val
                                                    : [val],
                                                z.array(z.string()),
                                              )
                                              .exactOptional(),
                                            type: z.string().exactOptional(),
                                          }),
                                        ),
                                      )
                                      .exactOptional(),
                                    groupBys: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(z.string()),
                                      )
                                      .exactOptional(),
                                    hide: z.stringbool().exactOptional(),
                                    instant: z.stringbool().exactOptional(),
                                    interval: z.string().exactOptional(),
                                    intervalFactor: z.coerce
                                      .bigint()
                                      .pipe(z.int64())
                                      .exactOptional(),
                                    legendFormat: z.string().exactOptional(),
                                    measurement: z
                                      .string()
                                      .meta({ description: 'For InfluxDB' })
                                      .exactOptional(),
                                    metricColumn: z.string().exactOptional(),
                                    metricKind: z.string().exactOptional(),
                                    metricName: z.string().exactOptional(),
                                    metricType: z.string().exactOptional(),
                                    metrics: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(
                                          z.object({
                                            field: z.string().exactOptional(),
                                            id: z.string().exactOptional(),
                                            type: z.string().exactOptional(),
                                          }),
                                        ),
                                      )
                                      .exactOptional(),
                                    namespace: z
                                      .string()
                                      .meta({ description: 'For CloudWatch' })
                                      .exactOptional(),
                                    perSeriesAligner: z.string().exactOptional(),
                                    period: z.string().exactOptional(),
                                    projectName: z
                                      .string()
                                      .meta({
                                        description:
                                          'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                      })
                                      .exactOptional(),
                                    query: z.string().exactOptional(),
                                    rawQuery: z.stringbool().exactOptional(),
                                    rawSql: z.string().exactOptional(),
                                    refId: z.string().exactOptional(),
                                    region: z.string().exactOptional(),
                                    select: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(
                                          z.preprocess(
                                            (val) =>
                                              val === undefined || Array.isArray(val) ? val : [val],
                                            z.array(
                                              z.object({
                                                params: z
                                                  .preprocess(
                                                    (val) =>
                                                      val === undefined || Array.isArray(val)
                                                        ? val
                                                        : [val],
                                                    z.array(z.string()),
                                                  )
                                                  .exactOptional(),
                                                type: z.string().exactOptional(),
                                              }),
                                            ),
                                          ),
                                        ),
                                      )
                                      .exactOptional(),
                                    statistics: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(z.string()),
                                      )
                                      .exactOptional(),
                                    step: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                    table: z
                                      .string()
                                      .meta({ description: 'For PostgreSQL' })
                                      .exactOptional(),
                                    target: z
                                      .string()
                                      .meta({ description: 'For Graphite' })
                                      .exactOptional(),
                                    timeColumn: z.string().exactOptional(),
                                    timeField: z.string().exactOptional(),
                                    valueType: z.string().exactOptional(),
                                    where: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(
                                          z.object({
                                            datatype: z.string().exactOptional(),
                                            name: z.string().exactOptional(),
                                            params: z
                                              .preprocess(
                                                (val) =>
                                                  val === undefined || Array.isArray(val)
                                                    ? val
                                                    : [val],
                                                z.array(z.string()),
                                              )
                                              .exactOptional(),
                                            type: z.string().exactOptional(),
                                          }),
                                        ),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'for an any panel' }),
                              ),
                            )
                            .exactOptional(),
                          thresholds: z.string().exactOptional(),
                          timeFrom: z.string().exactOptional(),
                          timeShift: z.string().exactOptional(),
                          title: z.string().exactOptional(),
                          tooltip: z
                            .object({
                              msResolution: z.stringbool().exactOptional(),
                              shared: z.stringbool().exactOptional(),
                              sort: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                              value_type: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          tooltipDecimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          transform: z.string().exactOptional(),
                          transparent: z.stringbool().exactOptional(),
                          type: z.string().exactOptional(),
                          valueFontSize: z.string().exactOptional(),
                          valueMaps: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(ValueMapSchema),
                            )
                            .exactOptional(),
                          valueName: z.string().exactOptional(),
                          'x-axis': z.stringbool().exactOptional(),
                          xAxis: z.object({ show: z.stringbool().exactOptional() }).exactOptional(),
                          xBucketNumber: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          xBucketSize: z.string().exactOptional(),
                          xaxis: z
                            .object({
                              decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                              format: z.string().exactOptional(),
                              label: z.string().exactOptional(),
                              logBase: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                              max: z
                                .object({
                                  Valid: z.stringbool().exactOptional(),
                                  Value: z
                                    .preprocess(
                                      (val) =>
                                        typeof val === 'string' &&
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number(),
                                    )
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              min: z
                                .object({
                                  Valid: z.stringbool().exactOptional(),
                                  Value: z
                                    .preprocess(
                                      (val) =>
                                        typeof val === 'string' &&
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number(),
                                    )
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              show: z.stringbool().exactOptional(),
                            })
                            .meta({ description: 'for a graph panel' })
                            .exactOptional(),
                          'y-axis': z.stringbool().exactOptional(),
                          yAxis: z
                            .object({
                              decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                              format: z.string().exactOptional(),
                              logBase: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                              max: z.string().exactOptional(),
                              min: z.string().exactOptional(),
                              show: z.stringbool().exactOptional(),
                              splitFactor: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .exactOptional(),
                            })
                            .exactOptional(),
                          yBucketBound: z.string().exactOptional(),
                          yBucketNumber: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          yBucketSize: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          y_formats: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(z.string()),
                            )
                            .exactOptional(),
                          yaxes: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z
                                  .object({
                                    decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                    format: z.string().exactOptional(),
                                    label: z.string().exactOptional(),
                                    logBase: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                    max: z
                                      .object({
                                        Valid: z.stringbool().exactOptional(),
                                        Value: z
                                          .preprocess(
                                            (val) =>
                                              typeof val === 'string' &&
                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                val,
                                              )
                                                ? Number(val)
                                                : val,
                                            z.number(),
                                          )
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                    min: z
                                      .object({
                                        Valid: z.stringbool().exactOptional(),
                                        Value: z
                                          .preprocess(
                                            (val) =>
                                              typeof val === 'string' &&
                                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                val,
                                              )
                                                ? Number(val)
                                                : val,
                                            z.number(),
                                          )
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                    show: z.stringbool().exactOptional(),
                                  })
                                  .meta({ description: 'for a graph panel' }),
                              ),
                            )
                            .exactOptional(),
                        }),
                      ),
                    )
                    .exactOptional(),
                  slug: z.string().exactOptional(),
                  template_vars: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            datasource: z
                              .object({
                                id: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                                name: z.string().exactOptional(),
                              })
                              .meta({
                                description:
                                  'GrafanaDataSource represents a Grafana datasource like Prometheus',
                              })
                              .exactOptional(),
                            hide: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .exactOptional(),
                            name: z.string().exactOptional(),
                            query: z.string().exactOptional(),
                            value: z.object({}).exactOptional(),
                          })
                          .meta({
                            description:
                              'GrafanaTemplateVars represents template variables in a bboard',
                          }),
                      ),
                    )
                    .exactOptional(),
                  title: z.string().exactOptional(),
                  uid: z.string().exactOptional(),
                  uri: z.string().exactOptional(),
                })
                .meta({ description: 'GrafanaBoard represents a Grafana board' })
                .exactOptional(),
              panels: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      alert: z
                        .object({
                          alertRuleTags: z.record(z.string(), z.string()).exactOptional(),
                          conditions: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z.object({
                                  evaluator: z
                                    .object({
                                      params: z
                                        .preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(
                                            z.preprocess(
                                              (val) =>
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                                  val,
                                                )
                                                  ? Number(val)
                                                  : val,
                                              z.number(),
                                            ),
                                          ),
                                        )
                                        .exactOptional(),
                                      type: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                  operator: AlertOperatorSchema.exactOptional(),
                                  query: z
                                    .object({
                                      params: z
                                        .preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.string()),
                                        )
                                        .exactOptional(),
                                    })
                                    .exactOptional(),
                                  reducer: z
                                    .object({
                                      params: z
                                        .preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.string()),
                                        )
                                        .exactOptional(),
                                      type: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                  type: z.string().exactOptional(),
                                }),
                              ),
                            )
                            .exactOptional(),
                          executionErrorState: z.string().exactOptional(),
                          for: z.string().exactOptional(),
                          frequency: z.string().exactOptional(),
                          handler: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          message: z.string().exactOptional(),
                          name: z.string().exactOptional(),
                          noDataState: z.string().exactOptional(),
                          notifications: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z
                                  .object({
                                    disableResolveMessage: z.stringbool().exactOptional(),
                                    frequency: z.string().exactOptional(),
                                    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                    isDefault: z.stringbool().exactOptional(),
                                    name: z.string().exactOptional(),
                                    sendReminder: z.stringbool().exactOptional(),
                                    settings: z.object({}).exactOptional(),
                                    type: z.string().exactOptional(),
                                    uid: z.string().exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                  }),
                              ),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      aliasColors: z.object({}).exactOptional(),
                      bars: z.stringbool().exactOptional(),
                      cards: z
                        .object({
                          cardPadding: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          cardRound: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      collapsed: z.stringbool().exactOptional(),
                      color: z
                        .object({
                          cardColor: z.string().exactOptional(),
                          colorScale: z.string().exactOptional(),
                          colorScheme: z.string().exactOptional(),
                          exponent: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          max: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          min: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          mode: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      colorBackground: z.stringbool().exactOptional(),
                      colorValue: z.stringbool().exactOptional(),
                      colors: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      columns: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(ColumnSchema),
                        )
                        .exactOptional(),
                      content: z.string().exactOptional(),
                      dashLength: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      dashboardTags: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      dashes: z.stringbool().exactOptional(),
                      dataFormat: z.string().exactOptional(),
                      datasource: z.string().exactOptional(),
                      decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      description: z.string().exactOptional(),
                      editable: z.stringbool().exactOptional(),
                      error: z.stringbool().exactOptional(),
                      fieldConfig: z
                        .object({
                          defaults: z
                            .object({
                              threshold: z
                                .object({
                                  mode: z.string().exactOptional(),
                                  steps: z
                                    .preprocess(
                                      (val) =>
                                        val === undefined || Array.isArray(val) ? val : [val],
                                      z.array(
                                        z.object({
                                          color: z.string().exactOptional(),
                                          value: z.string().exactOptional(),
                                        }),
                                      ),
                                    )
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              unit: z.string().exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      fill: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      folderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      format: z.string().exactOptional(),
                      gauge: z
                        .object({
                          maxValue: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.float32(),
                            )
                            .exactOptional(),
                          minValue: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.float32(),
                            )
                            .exactOptional(),
                          show: z.stringbool().exactOptional(),
                          thresholdLabels: z.stringbool().exactOptional(),
                          thresholdMarkers: z.stringbool().exactOptional(),
                        })
                        .meta({ description: 'for a stat' })
                        .exactOptional(),
                      gridPos: z
                        .object({
                          h: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          w: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          x: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          y: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                        })
                        .exactOptional(),
                      headings: z.stringbool().exactOptional(),
                      height: z.object({}).exactOptional(),
                      hideTimeOverride: z.stringbool().exactOptional(),
                      hideZeroBuckets: z.stringbool().exactOptional(),
                      highlightCards: z.stringbool().exactOptional(),
                      id: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      isNew: z.stringbool().exactOptional(),
                      leftYAxisLabel: z.string().exactOptional(),
                      legend: z
                        .object({
                          alignAsTable: z.stringbool().exactOptional(),
                          avg: z.stringbool().exactOptional(),
                          current: z.stringbool().exactOptional(),
                          hideEmpty: z.stringbool().exactOptional(),
                          hideZero: z.stringbool().exactOptional(),
                          max: z.stringbool().exactOptional(),
                          min: z.stringbool().exactOptional(),
                          rightSide: z.stringbool().exactOptional(),
                          show: z.stringbool().exactOptional(),
                          sideWidth: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                          total: z.stringbool().exactOptional(),
                          values: z.stringbool().exactOptional(),
                        })
                        .meta({ description: 'for a graph panel' })
                        .exactOptional(),
                      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      lines: z.stringbool().exactOptional(),
                      linewidth: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      links: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              asDropdown: z.stringbool().exactOptional(),
                              dashUri: z.string().exactOptional(),
                              dashboard: z.string().exactOptional(),
                              icon: z.string().exactOptional(),
                              includeVars: z.stringbool().exactOptional(),
                              keepTime: z.stringbool().exactOptional(),
                              params: z.string().exactOptional(),
                              tags: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.string()),
                                )
                                .exactOptional(),
                              targetBlank: z.stringbool().exactOptional(),
                              title: z.string().exactOptional(),
                              tooltip: z.string().exactOptional(),
                              type: z.string().exactOptional(),
                              url: z.string().exactOptional(),
                            }),
                          ),
                        )
                        .exactOptional(),
                      mappingType: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      mappingTypes: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              name: z.string().exactOptional(),
                              value: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            }),
                          ),
                        )
                        .exactOptional(),
                      maxDataPoints: z
                        .object({
                          Valid: z.stringbool().exactOptional(),
                          Value: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                        })
                        .exactOptional(),
                      minSpan: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        )
                        .exactOptional(),
                      mode: z.string().exactOptional(),
                      nameFilter: z.string().exactOptional(),
                      nullPointMode: z.string().exactOptional(),
                      onlyAlertsOnDashboard: z.stringbool().exactOptional(),
                      options: z
                        .object({
                          colorMode: z.string().exactOptional(),
                          content: z.string().exactOptional(),
                          displayMode: z.string().exactOptional(),
                          graphMode: z.string().exactOptional(),
                          justifyMode: z.string().exactOptional(),
                          mode: z.string().exactOptional(),
                          orientation: z.string().exactOptional(),
                          reduceOptions: z
                            .object({
                              calcs: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.string()),
                                )
                                .exactOptional(),
                              fields: z.string().exactOptional(),
                              values: z.stringbool().exactOptional(),
                            })
                            .exactOptional(),
                          textMode: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      pageSize: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      panels: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(PanelSchema),
                        )
                        .exactOptional(),
                      percentage: z.stringbool().exactOptional(),
                      pointradius: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        )
                        .exactOptional(),
                      points: z.stringbool().exactOptional(),
                      postfix: z.string().exactOptional(),
                      postfixFontSize: z.string().exactOptional(),
                      prefix: z.string().exactOptional(),
                      prefixFontSize: z.string().exactOptional(),
                      query: z.string().exactOptional(),
                      rangeMaps: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(RangeMapSchema),
                        )
                        .exactOptional(),
                      recent: z.stringbool().exactOptional(),
                      renderer: z.string().exactOptional(),
                      repeat: z.string().exactOptional(),
                      repeatPanelId: z.coerce
                        .bigint()
                        .pipe(z.uint64())
                        .meta({
                          description:
                            'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                        })
                        .exactOptional(),
                      reverseYBuckets: z.stringbool().exactOptional(),
                      rightYAxisLabel: z.string().exactOptional(),
                      scopedVars: z
                        .record(
                          z.string(),
                          z.object({
                            selected: z.stringbool().exactOptional(),
                            text: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      scroll: z.stringbool().exactOptional(),
                      search: z.stringbool().exactOptional(),
                      seriesOverrides: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .object({
                                alias: z.string().exactOptional(),
                                bars: z.stringbool().exactOptional(),
                                color: z.string().exactOptional(),
                                dashes: z.stringbool().exactOptional(),
                                fill: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                fillBelowTo: z.string().exactOptional(),
                                legend: z.stringbool().exactOptional(),
                                lines: z.stringbool().exactOptional(),
                                linewidth: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                nullPointMode: z.string().exactOptional(),
                                stack: z
                                  .object({
                                    Flag: z.stringbool().exactOptional(),
                                    Value: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                                transform: z.string().exactOptional(),
                                yaxis: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                zindex: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                              })
                              .meta({ description: 'for a graph panel' }),
                          ),
                        )
                        .exactOptional(),
                      show: z.string().exactOptional(),
                      showHeader: z.stringbool().exactOptional(),
                      sort: z
                        .object({
                          col: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          desc: z.stringbool().exactOptional(),
                        })
                        .meta({ description: 'for a graph panel' })
                        .exactOptional(),
                      sortOrder: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      spaceLength: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                      span: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.float32(),
                        )
                        .exactOptional(),
                      sparkline: z
                        .object({
                          fillColor: z.string().exactOptional(),
                          full: z.stringbool().exactOptional(),
                          lineColor: z.string().exactOptional(),
                          show: z.stringbool().exactOptional(),
                          ymax: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                          ymin: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                        })
                        .meta({ description: 'for a stat' })
                        .exactOptional(),
                      stack: z.stringbool().exactOptional(),
                      starred: z.stringbool().exactOptional(),
                      stateFilter: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      steppedLine: z.stringbool().exactOptional(),
                      styles: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .object({
                                alias: z.string().exactOptional(),
                                colorMode: z.string().exactOptional(),
                                colors: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(z.string()),
                                  )
                                  .exactOptional(),
                                dateFormat: z.string().exactOptional(),
                                decimals: z.coerce.bigint().pipe(z.uint64()).exactOptional(),
                                link: z.stringbool().exactOptional(),
                                linkTargetBlank: z.stringbool().exactOptional(),
                                linkTooltip: z.string().exactOptional(),
                                linkUrl: z.string().exactOptional(),
                                mappingType: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                pattern: z.string().exactOptional(),
                                thresholds: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(z.string()),
                                  )
                                  .exactOptional(),
                                type: z.string().exactOptional(),
                                unit: z.string().exactOptional(),
                                valueMaps: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(ValueMapSchema),
                                  )
                                  .exactOptional(),
                              })
                              .meta({ description: 'for a table' }),
                          ),
                        )
                        .exactOptional(),
                      tags: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      targets: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .object({
                                alias: z.string().exactOptional(),
                                aliasBy: z.string().exactOptional(),
                                alignOptions: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z
                                        .object({
                                          expanded: z.stringbool().exactOptional(),
                                          label: z.string().exactOptional(),
                                          options: z
                                            .preprocess(
                                              (val) =>
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
                                              z.array(
                                                z
                                                  .object({
                                                    label: z.string().exactOptional(),
                                                    metricKinds: z
                                                      .preprocess(
                                                        (val) =>
                                                          val === undefined || Array.isArray(val)
                                                            ? val
                                                            : [val],
                                                        z.array(z.string()),
                                                      )
                                                      .exactOptional(),
                                                    text: z.string().exactOptional(),
                                                    value: z.string().exactOptional(),
                                                    valueTypes: z
                                                      .preprocess(
                                                        (val) =>
                                                          val === undefined || Array.isArray(val)
                                                            ? val
                                                            : [val],
                                                        z.array(z.string()),
                                                      )
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                  }),
                                              ),
                                            )
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                        }),
                                    ),
                                  )
                                  .exactOptional(),
                                alignmentPeriod: z.string().exactOptional(),
                                bucketAggs: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z.object({
                                        field: z.string().exactOptional(),
                                        id: z.string().exactOptional(),
                                        settings: z
                                          .object({
                                            interval: z.string().exactOptional(),
                                            min_doc_count: z.object({}).exactOptional(),
                                            order: z.string().exactOptional(),
                                            orderBy: z.string().exactOptional(),
                                            size: z.string().exactOptional(),
                                          })
                                          .exactOptional(),
                                        type: z.string().exactOptional(),
                                      }),
                                    ),
                                  )
                                  .exactOptional(),
                                crossSeriesReducer: z.string().exactOptional(),
                                datasource: z.string().exactOptional(),
                                dimensions: z.record(z.string(), z.string()).exactOptional(),
                                dsType: z
                                  .string()
                                  .meta({ description: 'For Elasticsearch' })
                                  .exactOptional(),
                                expr: z
                                  .string()
                                  .meta({ description: 'For Prometheus' })
                                  .exactOptional(),
                                filters: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(z.string()),
                                  )
                                  .exactOptional(),
                                format: z.string().exactOptional(),
                                group: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z.object({
                                        params: z
                                          .preprocess(
                                            (val) =>
                                              val === undefined || Array.isArray(val) ? val : [val],
                                            z.array(z.string()),
                                          )
                                          .exactOptional(),
                                        type: z.string().exactOptional(),
                                      }),
                                    ),
                                  )
                                  .exactOptional(),
                                groupBys: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(z.string()),
                                  )
                                  .exactOptional(),
                                hide: z.stringbool().exactOptional(),
                                instant: z.stringbool().exactOptional(),
                                interval: z.string().exactOptional(),
                                intervalFactor: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                legendFormat: z.string().exactOptional(),
                                measurement: z
                                  .string()
                                  .meta({ description: 'For InfluxDB' })
                                  .exactOptional(),
                                metricColumn: z.string().exactOptional(),
                                metricKind: z.string().exactOptional(),
                                metricName: z.string().exactOptional(),
                                metricType: z.string().exactOptional(),
                                metrics: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z.object({
                                        field: z.string().exactOptional(),
                                        id: z.string().exactOptional(),
                                        type: z.string().exactOptional(),
                                      }),
                                    ),
                                  )
                                  .exactOptional(),
                                namespace: z
                                  .string()
                                  .meta({ description: 'For CloudWatch' })
                                  .exactOptional(),
                                perSeriesAligner: z.string().exactOptional(),
                                period: z.string().exactOptional(),
                                projectName: z
                                  .string()
                                  .meta({
                                    description:
                                      'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                  })
                                  .exactOptional(),
                                query: z.string().exactOptional(),
                                rawQuery: z.stringbool().exactOptional(),
                                rawSql: z.string().exactOptional(),
                                refId: z.string().exactOptional(),
                                region: z.string().exactOptional(),
                                select: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z.preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(
                                          z.object({
                                            params: z
                                              .preprocess(
                                                (val) =>
                                                  val === undefined || Array.isArray(val)
                                                    ? val
                                                    : [val],
                                                z.array(z.string()),
                                              )
                                              .exactOptional(),
                                            type: z.string().exactOptional(),
                                          }),
                                        ),
                                      ),
                                    ),
                                  )
                                  .exactOptional(),
                                statistics: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(z.string()),
                                  )
                                  .exactOptional(),
                                step: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                table: z
                                  .string()
                                  .meta({ description: 'For PostgreSQL' })
                                  .exactOptional(),
                                target: z
                                  .string()
                                  .meta({ description: 'For Graphite' })
                                  .exactOptional(),
                                timeColumn: z.string().exactOptional(),
                                timeField: z.string().exactOptional(),
                                valueType: z.string().exactOptional(),
                                where: z
                                  .preprocess(
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
                                    z.array(
                                      z.object({
                                        datatype: z.string().exactOptional(),
                                        name: z.string().exactOptional(),
                                        params: z
                                          .preprocess(
                                            (val) =>
                                              val === undefined || Array.isArray(val) ? val : [val],
                                            z.array(z.string()),
                                          )
                                          .exactOptional(),
                                        type: z.string().exactOptional(),
                                      }),
                                    ),
                                  )
                                  .exactOptional(),
                              })
                              .meta({ description: 'for an any panel' }),
                          ),
                        )
                        .exactOptional(),
                      thresholds: z.string().exactOptional(),
                      timeFrom: z.string().exactOptional(),
                      timeShift: z.string().exactOptional(),
                      title: z.string().exactOptional(),
                      tooltip: z
                        .object({
                          msResolution: z.stringbool().exactOptional(),
                          shared: z.stringbool().exactOptional(),
                          sort: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          value_type: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      tooltipDecimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                      transform: z.string().exactOptional(),
                      transparent: z.stringbool().exactOptional(),
                      type: z.string().exactOptional(),
                      valueFontSize: z.string().exactOptional(),
                      valueMaps: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(ValueMapSchema),
                        )
                        .exactOptional(),
                      valueName: z.string().exactOptional(),
                      'x-axis': z.stringbool().exactOptional(),
                      xAxis: z.object({ show: z.stringbool().exactOptional() }).exactOptional(),
                      xBucketNumber: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      xBucketSize: z.string().exactOptional(),
                      xaxis: z
                        .object({
                          decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          format: z.string().exactOptional(),
                          label: z.string().exactOptional(),
                          logBase: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          max: z
                            .object({
                              Valid: z.stringbool().exactOptional(),
                              Value: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .exactOptional(),
                            })
                            .exactOptional(),
                          min: z
                            .object({
                              Valid: z.stringbool().exactOptional(),
                              Value: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .exactOptional(),
                            })
                            .exactOptional(),
                          show: z.stringbool().exactOptional(),
                        })
                        .meta({ description: 'for a graph panel' })
                        .exactOptional(),
                      'y-axis': z.stringbool().exactOptional(),
                      yAxis: z
                        .object({
                          decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          format: z.string().exactOptional(),
                          logBase: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                          max: z.string().exactOptional(),
                          min: z.string().exactOptional(),
                          show: z.stringbool().exactOptional(),
                          splitFactor: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            )
                            .exactOptional(),
                        })
                        .exactOptional(),
                      yBucketBound: z.string().exactOptional(),
                      yBucketNumber: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      yBucketSize: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        )
                        .exactOptional(),
                      y_formats: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .exactOptional(),
                      yaxes: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z
                              .object({
                                decimals: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                format: z.string().exactOptional(),
                                label: z.string().exactOptional(),
                                logBase: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                                max: z
                                  .object({
                                    Valid: z.stringbool().exactOptional(),
                                    Value: z
                                      .preprocess(
                                        (val) =>
                                          typeof val === 'string' &&
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number(),
                                      )
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                min: z
                                  .object({
                                    Valid: z.stringbool().exactOptional(),
                                    Value: z
                                      .preprocess(
                                        (val) =>
                                          typeof val === 'string' &&
                                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number(),
                                      )
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                show: z.stringbool().exactOptional(),
                              })
                              .meta({ description: 'for a graph panel' }),
                          ),
                        )
                        .exactOptional(),
                    }),
                  ),
                )
                .exactOptional(),
              templateVars: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
            })
            .meta({
              description:
                'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
            }),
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
    validator('json', z.string()),
    validator('form', z.string()),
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
    validator('query', z.object({ dashboardSearch: z.string().exactOptional() })),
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
      z
        .object({
          concurrent_request: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'number of concurrent requests' })
            .exactOptional(),
          duration: z.string().meta({ description: 'duration of tests e.g. 30s' }).exactOptional(),
          endpoints: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'array of urls of performance results' })
            .exactOptional(),
          load_generators: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'array of load generators' })
            .exactOptional(),
          name: z.string().meta({ description: 'name of performance profile' }).exactOptional(),
          qps: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'qps in integer' })
            .exactOptional(),
          service_mesh: z
            .string()
            .meta({ description: 'service mesh for performance tests' })
            .exactOptional(),
        })
        .meta({
          description:
            'PerformanceProfileParameters structs contains parameters to save a performance profile',
        }),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('query', z.object({ uuid: z.uuid().exactOptional() })),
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
      z.object({
        clients: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                body: z.string().exactOptional(),
                connections: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                content_type: z.string().exactOptional(),
                cookies: z.record(z.string(), z.string()).exactOptional(),
                endpoint_urls: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                headers: z.record(z.string(), z.string()).exactOptional(),
                internal: z.stringbool().exactOptional(),
                load_generator: z.string().exactOptional(),
                protocol: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                rps: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
            ),
          )
          .meta({ description: 'Single or distributed load generators' })
          .exactOptional(),
        duration: z
          .string()
          .meta({ description: 'Length of time the endpoint will be under load' })
          .exactOptional(),
        id: z.string().exactOptional(),
        labels: z.record(z.string(), z.string()).exactOptional(),
        name: z.string().exactOptional(),
        smp_version: z.string().meta({ description: 'Spec version' }).exactOptional(),
      }),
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
    validator('query', z.object({ uuid: z.uuid().exactOptional() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
