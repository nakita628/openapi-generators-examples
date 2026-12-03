import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('form', type({ 'Upload Yaml/Yml File?': 'File' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ type: 'string' })),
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
    validator('param', type({ type: 'string' })),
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
    validator('form', type({ 'Upload Yaml/Yml File?': 'File' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
      type({
        'clients?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'body?': 'string',
                'connections?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'content_type?': 'string',
                'cookies?': type({ '[string]': 'string' }),
                'endpoint_urls?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                'headers?': type({ '[string]': 'string' }),
                'internal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'load_generator?': 'string',
                'protocol?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'rps?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              }),
            ).array(),
          )
          .describe('Single or distributed load generators'),
        'duration?': type('string').describe('Length of time the endpoint will be under load'),
        'id?': 'string',
        'labels?': type({ '[string]': 'string' }),
        'name?': 'string',
        'smp_version?': type('string').describe('Spec version'),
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
    validator('param', type({ id: 'string' })),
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
    validator('query', type({ 'provider?': 'string' })),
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
    validator('json', type('string')),
    validator('form', type('string')),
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
    validator('query', type({ 'adapter?': 'string' })),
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
      type({
        'adapter?': 'string',
        'query?': 'string',
        'customBody?': 'string',
        'namespace?': 'string',
        'deleteOp?': 'string',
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
    validator('query', type({ 'adapter?': 'string' })),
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
    validator('json', type(SelectedGrafanaConfigSchema).array()),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'board?': type({
              'org_id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                ),
              'panels?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'alert?': type({
                      'alertRuleTags?': type({ '[string]': 'string' }),
                      'conditions?': type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            'evaluator?': type({
                              'params?': type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(
                                  type('string').pipe((data, ctx) => {
                                    const value =
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                    return Number.isFinite(value) ? value : ctx.error('a number')
                                  }),
                                ).array(),
                              ),
                              'type?': 'string',
                            }),
                            'operator?': AlertOperatorSchema,
                            'query?': type({
                              'params?': type('unknown')
                                .pipe((data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                )
                                .to('string[]'),
                            }),
                            'reducer?': type({
                              'params?': type('unknown')
                                .pipe((data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                )
                                .to('string[]'),
                              'type?': 'string',
                            }),
                            'type?': 'string',
                          }),
                        ).array(),
                      ),
                      'executionErrorState?': 'string',
                      'for?': 'string',
                      'frequency?': 'string',
                      'handler?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'message?': 'string',
                      'name?': 'string',
                      'noDataState?': 'string',
                      'notifications?': type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            'disableResolveMessage?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'frequency?': 'string',
                            'id?': type('string')
                              .pipe((data, ctx) =>
                                /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                  ctx.mustBe('an int64'),
                              ),
                            'isDefault?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'name?': 'string',
                            'sendReminder?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'settings?': type({}),
                            'type?': 'string',
                            'uid?': 'string',
                          }).describe(
                            'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                          ),
                        ).array(),
                      ),
                    }),
                    'aliasColors?': type({}),
                    'bars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'cards?': type({
                      'cardPadding?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                      'cardRound?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    }),
                    'collapsed?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'color?': type({
                      'cardColor?': 'string',
                      'colorScale?': 'string',
                      'colorScheme?': 'string',
                      'exponent?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                      'max?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                      'min?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                      'mode?': 'string',
                    }),
                    'colorBackground?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'colorValue?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'colors?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]'),
                    'columns?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(ColumnSchema).array(),
                    ),
                    'content?': 'string',
                    'dashLength?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'dashboardTags?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]'),
                    'dashes?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'dataFormat?': 'string',
                    'datasource?': 'string',
                    'decimals?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'description?': 'string',
                    'editable?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'error?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'fieldConfig?': type({
                      'defaults?': type({
                        'threshold?': type({
                          'mode?': 'string',
                          'steps?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type({ 'color?': 'string', 'value?': 'string' })).array(),
                          ),
                        }),
                        'unit?': 'string',
                      }),
                    }),
                    'fill?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'folderId?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'format?': 'string',
                    'gauge?': type({
                      'maxValue?': type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        })
                        .pipe(
                          type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                        ),
                      'minValue?': type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        })
                        .pipe(
                          type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                        ),
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'thresholdLabels?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'thresholdMarkers?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }).describe('for a stat'),
                    'gridPos?': type({
                      'h?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'w?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'x?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'y?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                    'headings?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'height?': type({}),
                    'hideTimeOverride?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'hideZeroBuckets?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'highlightCards?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'id?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'isNew?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'leftYAxisLabel?': 'string',
                    'legend?': type({
                      'alignAsTable?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'avg?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                      'current?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'hideEmpty?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'hideZero?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'max?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                      'min?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                      'rightSide?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'sideWidth?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                        ),
                      'total?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'values?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }).describe('for a graph panel'),
                    'limit?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'lines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'linewidth?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'links?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'asDropdown?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'dashUri?': 'string',
                          'dashboard?': 'string',
                          'icon?': 'string',
                          'includeVars?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'keepTime?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'params?': 'string',
                          'tags?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'targetBlank?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'title?': 'string',
                          'tooltip?': 'string',
                          'type?': 'string',
                          'url?': 'string',
                        }),
                      ).array(),
                    ),
                    'mappingType?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'mappingTypes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'name?': 'string',
                          'value?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                        }),
                      ).array(),
                    ),
                    'maxDataPoints?': type({
                      'Valid?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'Value?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                    'minSpan?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      ),
                    'mode?': 'string',
                    'nameFilter?': 'string',
                    'nullPointMode?': 'string',
                    'onlyAlertsOnDashboard?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'options?': type({
                      'colorMode?': 'string',
                      'content?': 'string',
                      'displayMode?': 'string',
                      'graphMode?': 'string',
                      'justifyMode?': 'string',
                      'mode?': 'string',
                      'orientation?': 'string',
                      'reduceOptions?': type({
                        'calcs?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'fields?': 'string',
                        'values?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      }),
                      'textMode?': 'string',
                    }),
                    'pageSize?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'panels?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(PanelSchema).array(),
                    ),
                    'percentage?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'pointradius?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      ),
                    'points?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'postfix?': 'string',
                    'postfixFontSize?': 'string',
                    'prefix?': 'string',
                    'prefixFontSize?': 'string',
                    'query?': 'string',
                    'rangeMaps?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(RangeMapSchema).array(),
                    ),
                    'recent?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'renderer?': 'string',
                    'repeat?': 'string',
                    'repeatPanelId?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      )
                      .describe('RepeatIteration *int64   `json:"repeatIteration,omitempty"`'),
                    'reverseYBuckets?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'rightYAxisLabel?': 'string',
                    'scopedVars?': type({
                      '[string]': type({
                        'selected?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'text?': 'string',
                        'value?': 'string',
                      }),
                    }),
                    'scroll?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'search?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'seriesOverrides?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'alias?': 'string',
                          'bars?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'color?': 'string',
                          'dashes?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'fill?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'fillBelowTo?': 'string',
                          'legend?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'lines?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'linewidth?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'nullPointMode?': 'string',
                          'stack?': type({
                            'Flag?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'Value?': 'string',
                          }),
                          'transform?': 'string',
                          'yaxis?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'zindex?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                        }).describe('for a graph panel'),
                      ).array(),
                    ),
                    'show?': 'string',
                    'showHeader?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'sort?': type({
                      'col?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'desc?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }).describe('for a graph panel'),
                    'sortOrder?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'spaceLength?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'span?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      ),
                    'sparkline?': type({
                      'fillColor?': 'string',
                      'full?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'lineColor?': 'string',
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'ymax?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                      'ymin?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    }).describe('for a stat'),
                    'stack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'starred?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'stateFilter?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]'),
                    'steppedLine?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'styles?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'alias?': 'string',
                          'colorMode?': 'string',
                          'colors?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'dateFormat?': 'string',
                          'decimals?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= 0n && data <= 18446744073709551615n) ||
                                ctx.mustBe('a uint64'),
                            ),
                          'link?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'linkTargetBlank?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'linkTooltip?': 'string',
                          'linkUrl?': 'string',
                          'mappingType?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'pattern?': 'string',
                          'thresholds?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'type?': 'string',
                          'unit?': 'string',
                          'valueMaps?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(ValueMapSchema).array(),
                          ),
                        }).describe('for a table'),
                      ).array(),
                    ),
                    'tags?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]'),
                    'targets?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'alias?': 'string',
                          'aliasBy?': 'string',
                          'alignOptions?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                'expanded?': type(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                                'label?': 'string',
                                'options?': type('unknown').pipe(
                                  (data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  type(
                                    type({
                                      'label?': 'string',
                                      'metricKinds?': type('unknown')
                                        .pipe((data) =>
                                          data === undefined || Array.isArray(data) ? data : [data],
                                        )
                                        .to('string[]'),
                                      'text?': 'string',
                                      'value?': 'string',
                                      'valueTypes?': type('unknown')
                                        .pipe((data) =>
                                          data === undefined || Array.isArray(data) ? data : [data],
                                        )
                                        .to('string[]'),
                                    }).describe(
                                      'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                    ),
                                  ).array(),
                                ),
                              }).describe(
                                'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                              ),
                            ).array(),
                          ),
                          'alignmentPeriod?': 'string',
                          'bucketAggs?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                'field?': 'string',
                                'id?': 'string',
                                'settings?': type({
                                  'interval?': 'string',
                                  'min_doc_count?': type({}),
                                  'order?': 'string',
                                  'orderBy?': 'string',
                                  'size?': 'string',
                                }),
                                'type?': 'string',
                              }),
                            ).array(),
                          ),
                          'crossSeriesReducer?': 'string',
                          'datasource?': 'string',
                          'dimensions?': type({ '[string]': 'string' }),
                          'dsType?': type('string').describe('For Elasticsearch'),
                          'expr?': type('string').describe('For Prometheus'),
                          'filters?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'format?': 'string',
                          'group?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                'params?': type('unknown')
                                  .pipe((data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  )
                                  .to('string[]'),
                                'type?': 'string',
                              }),
                            ).array(),
                          ),
                          'groupBys?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'hide?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'instant?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'interval?': 'string',
                          'intervalFactor?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'legendFormat?': 'string',
                          'measurement?': type('string').describe('For InfluxDB'),
                          'metricColumn?': 'string',
                          'metricKind?': 'string',
                          'metricName?': 'string',
                          'metricType?': 'string',
                          'metrics?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({ 'field?': 'string', 'id?': 'string', 'type?': 'string' }),
                            ).array(),
                          ),
                          'namespace?': type('string').describe('For CloudWatch'),
                          'perSeriesAligner?': 'string',
                          'period?': 'string',
                          'projectName?': type('string').describe(
                            'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                          ),
                          'query?': 'string',
                          'rawQuery?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'rawSql?': 'string',
                          'refId?': 'string',
                          'region?': 'string',
                          'select?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(
                                  type({
                                    'params?': type('unknown')
                                      .pipe((data) =>
                                        data === undefined || Array.isArray(data) ? data : [data],
                                      )
                                      .to('string[]'),
                                    'type?': 'string',
                                  }),
                                ).array(),
                              ),
                            ).array(),
                          ),
                          'statistics?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'step?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'table?': type('string').describe('For PostgreSQL'),
                          'target?': type('string').describe('For Graphite'),
                          'timeColumn?': 'string',
                          'timeField?': 'string',
                          'valueType?': 'string',
                          'where?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                'datatype?': 'string',
                                'name?': 'string',
                                'params?': type('unknown')
                                  .pipe((data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  )
                                  .to('string[]'),
                                'type?': 'string',
                              }),
                            ).array(),
                          ),
                        }).describe('for an any panel'),
                      ).array(),
                    ),
                    'thresholds?': 'string',
                    'timeFrom?': 'string',
                    'timeShift?': 'string',
                    'title?': 'string',
                    'tooltip?': type({
                      'msResolution?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'shared?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'sort?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'value_type?': 'string',
                    }),
                    'tooltipDecimals?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'transform?': 'string',
                    'transparent?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'type?': 'string',
                    'valueFontSize?': 'string',
                    'valueMaps?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(ValueMapSchema).array(),
                    ),
                    'valueName?': 'string',
                    'x-axis?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'xAxis?': type({
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }),
                    'xBucketNumber?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'xBucketSize?': 'string',
                    'xaxis?': type({
                      'decimals?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'format?': 'string',
                      'label?': 'string',
                      'logBase?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'max?': type({
                        'Valid?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'Value?': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      }),
                      'min?': type({
                        'Valid?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'Value?': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      }),
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }).describe('for a graph panel'),
                    'y-axis?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'yAxis?': type({
                      'decimals?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'format?': 'string',
                      'logBase?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'max?': 'string',
                      'min?': 'string',
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'splitFactor?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    }),
                    'yBucketBound?': 'string',
                    'yBucketNumber?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'yBucketSize?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'y_formats?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]'),
                    'yaxes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'decimals?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'format?': 'string',
                          'label?': 'string',
                          'logBase?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'max?': type({
                            'Valid?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'Value?': type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          }),
                          'min?': type({
                            'Valid?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'Value?': type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          }),
                          'show?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        }).describe('for a graph panel'),
                      ).array(),
                    ),
                  }),
                ).array(),
              ),
              'slug?': 'string',
              'template_vars?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'datasource?': type({
                      'id?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                        ),
                      'name?': 'string',
                    }).describe(
                      'GrafanaDataSource represents a Grafana datasource like Prometheus',
                    ),
                    'hide?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'name?': 'string',
                    'query?': 'string',
                    'value?': type({}),
                  }).describe('GrafanaTemplateVars represents template variables in a bboard'),
                ).array(),
              ),
              'title?': 'string',
              'uid?': 'string',
              'uri?': 'string',
            }).describe('GrafanaBoard represents a Grafana board'),
            'panels?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'alert?': type({
                    'alertRuleTags?': type({ '[string]': 'string' }),
                    'conditions?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'evaluator?': type({
                            'params?': type('unknown').pipe(
                              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                              type(
                                type('string').pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                }),
                              ).array(),
                            ),
                            'type?': 'string',
                          }),
                          'operator?': AlertOperatorSchema,
                          'query?': type({
                            'params?': type('unknown')
                              .pipe((data) =>
                                data === undefined || Array.isArray(data) ? data : [data],
                              )
                              .to('string[]'),
                          }),
                          'reducer?': type({
                            'params?': type('unknown')
                              .pipe((data) =>
                                data === undefined || Array.isArray(data) ? data : [data],
                              )
                              .to('string[]'),
                            'type?': 'string',
                          }),
                          'type?': 'string',
                        }),
                      ).array(),
                    ),
                    'executionErrorState?': 'string',
                    'for?': 'string',
                    'frequency?': 'string',
                    'handler?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'message?': 'string',
                    'name?': 'string',
                    'noDataState?': 'string',
                    'notifications?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'disableResolveMessage?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'frequency?': 'string',
                          'id?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'isDefault?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'name?': 'string',
                          'sendReminder?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'settings?': type({}),
                          'type?': 'string',
                          'uid?': 'string',
                        }).describe(
                          'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                        ),
                      ).array(),
                    ),
                  }),
                  'aliasColors?': type({}),
                  'bars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'cards?': type({
                    'cardPadding?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'cardRound?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  }),
                  'collapsed?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'color?': type({
                    'cardColor?': 'string',
                    'colorScale?': 'string',
                    'colorScheme?': 'string',
                    'exponent?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'max?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'min?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'mode?': 'string',
                  }),
                  'colorBackground?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'colorValue?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'colors?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'columns?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ColumnSchema).array(),
                  ),
                  'content?': 'string',
                  'dashLength?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'dashboardTags?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'dashes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'dataFormat?': 'string',
                  'datasource?': 'string',
                  'decimals?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'description?': 'string',
                  'editable?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'error?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'fieldConfig?': type({
                    'defaults?': type({
                      'threshold?': type({
                        'mode?': 'string',
                        'steps?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(type({ 'color?': 'string', 'value?': 'string' })).array(),
                        ),
                      }),
                      'unit?': 'string',
                    }),
                  }),
                  'fill?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'folderId?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'format?': 'string',
                  'gauge?': type({
                    'maxValue?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      ),
                    'minValue?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      ),
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'thresholdLabels?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'thresholdMarkers?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  }).describe('for a stat'),
                  'gridPos?': type({
                    'h?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'w?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'x?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'y?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                  'headings?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'height?': type({}),
                  'hideTimeOverride?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'hideZeroBuckets?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'highlightCards?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'isNew?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'leftYAxisLabel?': 'string',
                  'legend?': type({
                    'alignAsTable?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'avg?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'current?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'hideEmpty?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'hideZero?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'max?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'min?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'rightSide?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'sideWidth?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'values?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  }).describe('for a graph panel'),
                  'limit?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'lines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'linewidth?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'links?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'asDropdown?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'dashUri?': 'string',
                        'dashboard?': 'string',
                        'icon?': 'string',
                        'includeVars?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'keepTime?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'params?': 'string',
                        'tags?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'targetBlank?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'title?': 'string',
                        'tooltip?': 'string',
                        'type?': 'string',
                        'url?': 'string',
                      }),
                    ).array(),
                  ),
                  'mappingType?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'mappingTypes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'name?': 'string',
                        'value?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      }),
                    ).array(),
                  ),
                  'maxDataPoints?': type({
                    'Valid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'Value?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                  'minSpan?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                  'mode?': 'string',
                  'nameFilter?': 'string',
                  'nullPointMode?': 'string',
                  'onlyAlertsOnDashboard?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'options?': type({
                    'colorMode?': 'string',
                    'content?': 'string',
                    'displayMode?': 'string',
                    'graphMode?': 'string',
                    'justifyMode?': 'string',
                    'mode?': 'string',
                    'orientation?': 'string',
                    'reduceOptions?': type({
                      'calcs?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]'),
                      'fields?': 'string',
                      'values?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }),
                    'textMode?': 'string',
                  }),
                  'pageSize?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'panels?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(PanelSchema).array(),
                  ),
                  'percentage?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'pointradius?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                  'points?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'postfix?': 'string',
                  'postfixFontSize?': 'string',
                  'prefix?': 'string',
                  'prefixFontSize?': 'string',
                  'query?': 'string',
                  'rangeMaps?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(RangeMapSchema).array(),
                  ),
                  'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'renderer?': 'string',
                  'repeat?': 'string',
                  'repeatPanelId?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    )
                    .describe('RepeatIteration *int64   `json:"repeatIteration,omitempty"`'),
                  'reverseYBuckets?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'rightYAxisLabel?': 'string',
                  'scopedVars?': type({
                    '[string]': type({
                      'selected?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'text?': 'string',
                      'value?': 'string',
                    }),
                  }),
                  'scroll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'seriesOverrides?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'alias?': 'string',
                        'bars?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'color?': 'string',
                        'dashes?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'fill?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'fillBelowTo?': 'string',
                        'legend?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'lines?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'linewidth?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'nullPointMode?': 'string',
                        'stack?': type({
                          'Flag?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'Value?': 'string',
                        }),
                        'transform?': 'string',
                        'yaxis?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'zindex?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      }).describe('for a graph panel'),
                    ).array(),
                  ),
                  'show?': 'string',
                  'showHeader?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'sort?': type({
                    'col?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  }).describe('for a graph panel'),
                  'sortOrder?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'spaceLength?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'span?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                  'sparkline?': type({
                    'fillColor?': 'string',
                    'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'lineColor?': 'string',
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'ymax?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'ymin?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  }).describe('for a stat'),
                  'stack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'starred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'stateFilter?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'steppedLine?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'styles?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'alias?': 'string',
                        'colorMode?': 'string',
                        'colors?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'dateFormat?': 'string',
                        'decimals?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= 0n && data <= 18446744073709551615n) ||
                              ctx.mustBe('a uint64'),
                          ),
                        'link?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'linkTargetBlank?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'linkTooltip?': 'string',
                        'linkUrl?': 'string',
                        'mappingType?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'pattern?': 'string',
                        'thresholds?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'type?': 'string',
                        'unit?': 'string',
                        'valueMaps?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(ValueMapSchema).array(),
                        ),
                      }).describe('for a table'),
                    ).array(),
                  ),
                  'tags?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'targets?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'alias?': 'string',
                        'aliasBy?': 'string',
                        'alignOptions?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              'expanded?': type(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                              'label?': 'string',
                              'options?': type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(
                                  type({
                                    'label?': 'string',
                                    'metricKinds?': type('unknown')
                                      .pipe((data) =>
                                        data === undefined || Array.isArray(data) ? data : [data],
                                      )
                                      .to('string[]'),
                                    'text?': 'string',
                                    'value?': 'string',
                                    'valueTypes?': type('unknown')
                                      .pipe((data) =>
                                        data === undefined || Array.isArray(data) ? data : [data],
                                      )
                                      .to('string[]'),
                                  }).describe(
                                    'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                  ),
                                ).array(),
                              ),
                            }).describe(
                              'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                            ),
                          ).array(),
                        ),
                        'alignmentPeriod?': 'string',
                        'bucketAggs?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              'field?': 'string',
                              'id?': 'string',
                              'settings?': type({
                                'interval?': 'string',
                                'min_doc_count?': type({}),
                                'order?': 'string',
                                'orderBy?': 'string',
                                'size?': 'string',
                              }),
                              'type?': 'string',
                            }),
                          ).array(),
                        ),
                        'crossSeriesReducer?': 'string',
                        'datasource?': 'string',
                        'dimensions?': type({ '[string]': 'string' }),
                        'dsType?': type('string').describe('For Elasticsearch'),
                        'expr?': type('string').describe('For Prometheus'),
                        'filters?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'format?': 'string',
                        'group?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              'params?': type('unknown')
                                .pipe((data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                )
                                .to('string[]'),
                              'type?': 'string',
                            }),
                          ).array(),
                        ),
                        'groupBys?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'hide?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'instant?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'interval?': 'string',
                        'intervalFactor?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'legendFormat?': 'string',
                        'measurement?': type('string').describe('For InfluxDB'),
                        'metricColumn?': 'string',
                        'metricKind?': 'string',
                        'metricName?': 'string',
                        'metricType?': 'string',
                        'metrics?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({ 'field?': 'string', 'id?': 'string', 'type?': 'string' }),
                          ).array(),
                        ),
                        'namespace?': type('string').describe('For CloudWatch'),
                        'perSeriesAligner?': 'string',
                        'period?': 'string',
                        'projectName?': type('string').describe(
                          'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                        ),
                        'query?': 'string',
                        'rawQuery?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'rawSql?': 'string',
                        'refId?': 'string',
                        'region?': 'string',
                        'select?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type('unknown').pipe(
                              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                              type(
                                type({
                                  'params?': type('unknown')
                                    .pipe((data) =>
                                      data === undefined || Array.isArray(data) ? data : [data],
                                    )
                                    .to('string[]'),
                                  'type?': 'string',
                                }),
                              ).array(),
                            ),
                          ).array(),
                        ),
                        'statistics?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'step?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'table?': type('string').describe('For PostgreSQL'),
                        'target?': type('string').describe('For Graphite'),
                        'timeColumn?': 'string',
                        'timeField?': 'string',
                        'valueType?': 'string',
                        'where?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              'datatype?': 'string',
                              'name?': 'string',
                              'params?': type('unknown')
                                .pipe((data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                )
                                .to('string[]'),
                              'type?': 'string',
                            }),
                          ).array(),
                        ),
                      }).describe('for an any panel'),
                    ).array(),
                  ),
                  'thresholds?': 'string',
                  'timeFrom?': 'string',
                  'timeShift?': 'string',
                  'title?': 'string',
                  'tooltip?': type({
                    'msResolution?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'shared?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'sort?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'value_type?': 'string',
                  }),
                  'tooltipDecimals?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'transform?': 'string',
                  'transparent?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'type?': 'string',
                  'valueFontSize?': 'string',
                  'valueMaps?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ValueMapSchema).array(),
                  ),
                  'valueName?': 'string',
                  'x-axis?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'xAxis?': type({
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  }),
                  'xBucketNumber?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'xBucketSize?': 'string',
                  'xaxis?': type({
                    'decimals?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'format?': 'string',
                    'label?': 'string',
                    'logBase?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'max?': type({
                      'Valid?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'Value?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    }),
                    'min?': type({
                      'Valid?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'Value?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    }),
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  }).describe('for a graph panel'),
                  'y-axis?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'yAxis?': type({
                    'decimals?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'format?': 'string',
                    'logBase?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'max?': 'string',
                    'min?': 'string',
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'splitFactor?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  }),
                  'yBucketBound?': 'string',
                  'yBucketNumber?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'yBucketSize?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'y_formats?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'yaxes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'decimals?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'format?': 'string',
                        'label?': 'string',
                        'logBase?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'max?': type({
                          'Valid?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'Value?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        }),
                        'min?': type({
                          'Valid?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'Value?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        }),
                        'show?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      }).describe('for a graph panel'),
                    ).array(),
                  ),
                }),
              ).array(),
            ),
            'templateVars?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          }).describe(
            'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
          ),
        ).array(),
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
    validator('json', type('string')),
    validator('form', type('string')),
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
    validator('query', type({ 'dashboardSearch?': 'string' })),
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
      type({
        'concurrent_request?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('number of concurrent requests'),
        'duration?': type('string').describe('duration of tests e.g. 30s'),
        'endpoints?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('array of urls of performance results'),
        'load_generators?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('array of load generators'),
        'name?': type('string').describe('name of performance profile'),
        'qps?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('qps in integer'),
        'service_mesh?': type('string').describe('service mesh for performance tests'),
      }).describe(
        'PerformanceProfileParameters structs contains parameters to save a performance profile',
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('query', type({ 'uuid?': 'string.uuid' })),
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
      type({
        'clients?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'body?': 'string',
                'connections?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'content_type?': 'string',
                'cookies?': type({ '[string]': 'string' }),
                'endpoint_urls?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                'headers?': type({ '[string]': 'string' }),
                'internal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'load_generator?': 'string',
                'protocol?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'rps?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              }),
            ).array(),
          )
          .describe('Single or distributed load generators'),
        'duration?': type('string').describe('Length of time the endpoint will be under load'),
        'id?': 'string',
        'labels?': type({ '[string]': 'string' }),
        'name?': 'string',
        'smp_version?': type('string').describe('Spec version'),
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
    validator('query', type({ 'uuid?': 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
