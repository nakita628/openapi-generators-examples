import { Elysia, t } from 'elysia'
import {
  AdapterSchema,
  AlertSchema,
  AlertConditionSchema,
  AlertEvaluatorSchema,
  AlertNotificationSchema,
  AlertOperatorSchema,
  AlertQuerySchema,
  AlertReducerSchema,
  ApplicationsAPIResponseSchema,
  AxisSchema,
  BoolStringSchema,
  CapabilitiesSchema,
  CapabilitySchema,
  ClientIPConfigSchema,
  ColumnSchema,
  ColumnStyleSchema,
  ExtensionsSchema,
  FeatureSchema,
  FieldConfigSchema,
  FieldsV1Schema,
  FiltersAPIResponseSchema,
  FloatStringSchema,
  GaugeSchema,
  GrafanaSchema,
  GrafanaBoardSchema,
  GrafanaConfigParamsSchema,
  GrafanaDataSourceSchema,
  GrafanaTemplateVarsSchema,
  GraphQLExtensionSchema,
  GraphQLExtensionsSchema,
  HrefSchema,
  IPFamilySchema,
  IntOrStringSchema,
  IntStringSchema,
  K8SConfigSchema,
  K8SContextSchema,
  K8SNodeSchema,
  LatenciesMsSchema,
  LegendSchema,
  LinkSchema,
  LoadBalancerIngressSchema,
  LoadBalancerStatusSchema,
  LoadTestPreferencesSchema,
  ManagedFieldsEntrySchema,
  ManagedFieldsOperationTypeSchema,
  MapSchema,
  MapTypeSchema,
  MesheryApplicationSchema,
  MesheryFilterSchema,
  MesheryPatternSchema,
  NavigatorExtensionSchema,
  NavigatorExtensionsSchema,
  OpCategorySchema,
  OptionsSchema,
  OwnerReferenceSchema,
  PanelSchema,
  PatternsAPIResponseSchema,
  PerformanceProfileSchema,
  PerformanceProfileParametersSchema,
  PerformanceProfilesAPIResponseSchema,
  PerformanceResultSchema,
  PerformanceResultsAPIResponseSchema,
  PerformanceSpecSchema,
  PerformanceTestConfigSchema,
  PerformanceTestConfigClientSchema,
  PerformanceTestConfigClientProtocolSchema,
  PreferenceSchema,
  PrometheusSchema,
  ProtocolSchema,
  ProviderPropertiesSchema,
  ProviderTypeSchema,
  RangeMapSchema,
  RunnerResultsSchema,
  ScheduleSchema,
  SchedulesAPIResponseSchema,
  SelectedGrafanaConfigSchema,
  SeriesOverrideSchema,
  ServiceSchema,
  ServiceAffinitySchema,
  ServiceExternalTrafficPolicyTypeSchema,
  ServicePortSchema,
  ServiceSpecSchema,
  ServiceStatusSchema,
  ServiceTypeSchema,
  SessionAffinityConfigSchema,
  SortSchema,
  SparkLineSchema,
  StackdriverAlignOptionSchema,
  StackdriverAlignOptionsSchema,
  StringArraySchema,
  SupportedOperationSchema,
  TargetSchema,
  ThresholdSchema,
  TimeSchema,
  TooltipSchema,
  TypeSchema,
  UIDSchema,
  UUIDSchema,
  UserPrefsExtensionSchema,
  UserPrefsExtensionsSchema,
  ValueMapSchema,
  VersionSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Adapter: AdapterSchema,
    Alert: AlertSchema,
    AlertCondition: AlertConditionSchema,
    AlertEvaluator: AlertEvaluatorSchema,
    AlertNotification: AlertNotificationSchema,
    AlertOperator: AlertOperatorSchema,
    AlertQuery: AlertQuerySchema,
    AlertReducer: AlertReducerSchema,
    ApplicationsAPIResponse: ApplicationsAPIResponseSchema,
    Axis: AxisSchema,
    BoolString: BoolStringSchema,
    Capabilities: CapabilitiesSchema,
    Capability: CapabilitySchema,
    ClientIPConfig: ClientIPConfigSchema,
    Column: ColumnSchema,
    ColumnStyle: ColumnStyleSchema,
    Extensions: ExtensionsSchema,
    Feature: FeatureSchema,
    FieldConfig: FieldConfigSchema,
    FieldsV1: FieldsV1Schema,
    FiltersAPIResponse: FiltersAPIResponseSchema,
    FloatString: FloatStringSchema,
    Gauge: GaugeSchema,
    Grafana: GrafanaSchema,
    GrafanaBoard: GrafanaBoardSchema,
    GrafanaConfigParams: GrafanaConfigParamsSchema,
    GrafanaDataSource: GrafanaDataSourceSchema,
    GrafanaTemplateVars: GrafanaTemplateVarsSchema,
    GraphQLExtension: GraphQLExtensionSchema,
    GraphQLExtensions: GraphQLExtensionsSchema,
    Href: HrefSchema,
    IPFamily: IPFamilySchema,
    IntOrString: IntOrStringSchema,
    IntString: IntStringSchema,
    K8SConfig: K8SConfigSchema,
    K8SContext: K8SContextSchema,
    K8SNode: K8SNodeSchema,
    LatenciesMs: LatenciesMsSchema,
    Legend: LegendSchema,
    Link: LinkSchema,
    LoadBalancerIngress: LoadBalancerIngressSchema,
    LoadBalancerStatus: LoadBalancerStatusSchema,
    LoadTestPreferences: LoadTestPreferencesSchema,
    ManagedFieldsEntry: ManagedFieldsEntrySchema,
    ManagedFieldsOperationType: ManagedFieldsOperationTypeSchema,
    Map: MapSchema,
    MapType: MapTypeSchema,
    MesheryApplication: MesheryApplicationSchema,
    MesheryFilter: MesheryFilterSchema,
    MesheryPattern: MesheryPatternSchema,
    NavigatorExtension: NavigatorExtensionSchema,
    NavigatorExtensions: NavigatorExtensionsSchema,
    OpCategory: OpCategorySchema,
    Options: OptionsSchema,
    OwnerReference: OwnerReferenceSchema,
    Panel: PanelSchema,
    PatternsAPIResponse: PatternsAPIResponseSchema,
    PerformanceProfile: PerformanceProfileSchema,
    PerformanceProfileParameters: PerformanceProfileParametersSchema,
    PerformanceProfilesAPIResponse: PerformanceProfilesAPIResponseSchema,
    PerformanceResult: PerformanceResultSchema,
    PerformanceResultsAPIResponse: PerformanceResultsAPIResponseSchema,
    PerformanceSpec: PerformanceSpecSchema,
    PerformanceTestConfig: PerformanceTestConfigSchema,
    PerformanceTestConfigClient: PerformanceTestConfigClientSchema,
    PerformanceTestConfigClientProtocol: PerformanceTestConfigClientProtocolSchema,
    Preference: PreferenceSchema,
    Prometheus: PrometheusSchema,
    Protocol: ProtocolSchema,
    ProviderProperties: ProviderPropertiesSchema,
    ProviderType: ProviderTypeSchema,
    RangeMap: RangeMapSchema,
    RunnerResults: RunnerResultsSchema,
    Schedule: ScheduleSchema,
    SchedulesAPIResponse: SchedulesAPIResponseSchema,
    SelectedGrafanaConfig: SelectedGrafanaConfigSchema,
    SeriesOverride: SeriesOverrideSchema,
    Service: ServiceSchema,
    ServiceAffinity: ServiceAffinitySchema,
    ServiceExternalTrafficPolicyType: ServiceExternalTrafficPolicyTypeSchema,
    ServicePort: ServicePortSchema,
    ServiceSpec: ServiceSpecSchema,
    ServiceStatus: ServiceStatusSchema,
    ServiceType: ServiceTypeSchema,
    SessionAffinityConfig: SessionAffinityConfigSchema,
    Sort: SortSchema,
    SparkLine: SparkLineSchema,
    StackdriverAlignOption: StackdriverAlignOptionSchema,
    StackdriverAlignOptions: StackdriverAlignOptionsSchema,
    StringArray: StringArraySchema,
    SupportedOperation: SupportedOperationSchema,
    Target: TargetSchema,
    Threshold: ThresholdSchema,
    Time: TimeSchema,
    Tooltip: TooltipSchema,
    Type: TypeSchema,
    UID: UIDSchema,
    UUID: UUIDSchema,
    UserPrefsExtension: UserPrefsExtensionSchema,
    UserPrefsExtensions: UserPrefsExtensionsSchema,
    ValueMap: ValueMapSchema,
    Version: VersionSchema,
  })
  .get('/api/application', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApplicationsAPIResponse' },
    detail: {
      tags: ['ApplicationsAPI'],
      summary: 'Handle GET request for Application Files',
      description: 'Returns requests for all Meshery Applications',
      operationId: 'idGetApplicationFileRequest',
    },
  })
  .post('/api/application', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MesheryApplication' },
    detail: {
      tags: ['ApplicationsAPI'],
      summary: 'Handle POST request for Application Files',
      description: 'Save attached Meshery Application File',
      operationId: 'idPostApplicationFileRequest',
    },
  })
  .post('/api/application/deploy', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.idPostDeployApplicationFileBody,
    response: { 200: 'MesheryApplication' },
    detail: {
      tags: ['ApplicationsAPI'],
      summary: 'Handle POST request for Application File Deploy',
      description: 'Deploy an attached application file with the request',
      operationId: 'idPostDeployApplicationFile',
    },
  })
  .delete('/api/application/deploy', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['ApplicationsAPI'],
      summary: 'Handle DELETE request for Application File Deploy',
      description: 'Delete a deployed application file with the request',
      operationId: 'idDeleteApplicationFile',
    },
  })
  .get('/api/application/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idGetMesheryApplicationParams,
    response: { 200: 'MesheryApplication' },
    detail: {
      tags: ['ApplicationsAPI'],
      summary: 'Handle GET request for Meshery Application with the given id',
      description: 'Fetches the list of all applications saved by the current user',
      operationId: 'idGetMesheryApplication',
    },
  })
  .delete('/api/application/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idDeleteMesheryApplicationFileParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ApplicationsAPI'],
      summary: 'Handle Delete for a Meshery Application File',
      description: 'Deletes a meshery application file with ID: id',
      operationId: 'idDeleteMesheryApplicationFile',
    },
  })
  .get('/api/filter', () => { throw new Error('Not implemented') }, {
    response: { 200: 'FiltersAPIResponse' },
    detail: {
      tags: ['FiltersAPI'],
      summary: 'Handle GET request for all filters',
      description: 'Returns all the Meshery Filters saved by the current user',
      operationId: 'idGetFilterFile',
    },
  })
  .post('/api/filter', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MesheryFilter' },
    detail: {
      tags: ['FiltersAPI'],
      summary: 'Handle POST requests for Meshery Filters',
      description: 'Used to save/update a Meshery Filter',
      operationId: 'idPostFilterFile',
    },
  })
  .get('/api/filter/file/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idGetFilterFilesParams,
    response: { 200: 'MesheryFilter' },
    detail: {
      tags: ['FiltersAPI'],
      summary: 'Handle GET request for filter file with given id',
      description: 'Returns the Meshery Filter file saved by the current user with the given id',
      operationId: 'idGetFilterFiles',
    },
  })
  .get('/api/filter/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idGetMesheryFilterParams,
    response: { 200: 'MesheryFilter' },
    detail: {
      tags: ['FiltersAPI'],
      summary: 'Handle GET request for a Meshery Filter',
      description: 'Fetches the Meshery Filter with the given id',
      operationId: 'idGetMesheryFilter',
    },
  })
  .delete('/api/filter/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idDeleteMesheryFilterParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['FiltersAPI'],
      summary: 'Handle Delete for a Meshery Filter',
      description: 'Deletes a meshery filter with ID: id',
      operationId: 'idDeleteMesheryFilter',
    },
  })
  .get('/api/oam/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idGETOAMMesheryPatternParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['PatternsAPI'],
      summary: 'Handles the get requests for the OAM objects',
      description:
        'Getting list of workloads/traits/scopes\n\n{type} being of either trait, scope, workload; registration of adapter capabilities.',
      operationId: 'idGETOAMMesheryPattern',
    },
  })
  .post('/api/oam/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idPOSTOAMMesheryPatternParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['PatternsAPI'],
      summary: 'Handles registering OMA objects',
      description:
        'Adding a workload/trait/scope\n\n{type} being of either trait, scope, workload; registration of adapter capabilities.',
      operationId: 'idPOSTOAMMesheryPattern',
    },
  })
  .get('/api/pattern', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PatternsAPIResponse' },
    detail: {
      tags: ['PatternsAPI'],
      summary: 'Handle GET request for patterns',
      description:
        'Returns the list of all the patterns saved by the current user\nThis will return all the patterns with their details',
      operationId: 'idGetPatternFiles',
    },
  })
  .post('/api/pattern', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MesheryPattern' },
    detail: {
      tags: ['PatternsAPI'],
      summary: 'Handle POST requests for patterns',
      description: 'Edit/update a meshery pattern',
      operationId: 'idPostPatternFile',
    },
  })
  .post('/api/pattern/deploy', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.idPostDeployPatternBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['PatternsAPI'],
      summary: 'Handle POST request for Pattern Deploy',
      description: 'Deploy an attached pattern with the request',
      operationId: 'idPostDeployPattern',
    },
  })
  .delete('/api/pattern/deploy', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['PatternsAPI'],
      summary: 'Handle DELETE request for Pattern Deploy',
      description: 'Delete a deployed pattern with the request',
      operationId: 'idDeleteDeployPattern',
    },
  })
  .get('/api/pattern/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idGetMesheryPatternParams,
    response: { 200: 'MesheryPattern' },
    detail: {
      tags: ['PatternsAPI'],
      summary: 'Handle GET for a Meshery Pattern',
      description: 'Fetches the pattern with the given id',
      operationId: 'idGetMesheryPattern',
    },
  })
  .delete('/api/pattern/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idDeleteMesheryPatternParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['PatternsAPI'],
      summary: 'Handle Delete for a Meshery Pattern',
      description: 'Deletes a meshery pattern with ID: id',
      operationId: 'idDeleteMesheryPattern',
    },
  })
  .get('/api/perf/profile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PerformanceTestConfig',
    response: { 200: t.Void() },
    detail: {
      tags: ['PerfAPI'],
      summary: 'Handle GET request to run a test',
      description: 'Runs the load test with the given parameters',
      operationId: 'idRunPerfTest',
    },
  })
  .get('/api/perf/profile/result', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PerformanceResultsAPIResponse' },
    detail: {
      tags: ['PerfAPI'],
      summary: 'Handles GET requests for perf results',
      description: 'Returns pages of all the perf results from Remote Provider',
      operationId: 'idGetAllPerfResults',
    },
  })
  .get('/api/perf/profile/result/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idGetSinglePerfResultParams,
    response: { 200: 'PerformanceSpec' },
    detail: {
      tags: ['PerfAPI'],
      summary: 'Handles GET requests for perf result',
      description: 'Returns an individual result from provider',
      operationId: 'idGetSinglePerfResult',
    },
  })
  .get('/api/provider', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.idChoiceProviderQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['ProvidersAPI'],
      summary: 'Handle GET request for the choice of provider',
      description: 'Update the choice of provider in system',
      operationId: 'idChoiceProvider',
    },
  })
  .get('/api/provider/capabilities', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['ProvidersAPI'],
      summary: 'Handle GET requests for Provider',
      description: 'Returns the capabilities.json for the provider',
      operationId: 'idGetProviderCapabilities',
    },
  })
  .get('/api/provider/extension', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['ProvidersAPI'],
      summary: 'Handle GET request for React Components',
      description: 'handles the requests to serve react components from the provider package',
      operationId: 'idReactComponents',
    },
  })
  .get('/api/providers', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.idGetProvidersListResponse200 },
    detail: {
      tags: ['ProvidersAPI'],
      summary: 'Handle GET request for list of providers',
      description: 'Returns the available list of providers',
      operationId: 'idGetProvidersList',
    },
  })
  .post('/api/system/adapter/manage', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.idPostAdapterConfigBody,
    response: { 200: ApiModel.idPostAdapterConfigResponse200 },
    detail: {
      tags: ['SystemAPI'],
      summary: 'Handle POST requests to persist adapter config',
      description: 'Used to persist adapter config',
      operationId: 'idPostAdapterConfig',
    },
  })
  .delete('/api/system/adapter/manage', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.idDeleteAdapterConfigQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['SystemAPI'],
      summary: 'Handle DELETE requests to delete adapter config',
      description: 'Used to delete adapter configuration',
      operationId: 'idDeleteAdapterConfig',
    },
  })
  .post('/api/system/adapter/operation', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.idPostAdapterOperationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['SystemAPI'],
      summary: 'Handle POST requests for Adapter Operations',
      description: 'Used to send operations to the adapters',
      operationId: 'idPostAdapterOperation',
    },
  })
  .get('/api/system/adapters', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.idGetSystemAdaptersQuery,
    response: { 200: ApiModel.idGetSystemAdaptersResponse200 },
    detail: {
      tags: ['SystemAPI'],
      summary: 'Handle GET request for adapters',
      description: 'Fetches and returns all the adapters and ping adapters',
      operationId: 'idGetSystemAdapters',
    },
  })
  .post('/api/system/kubernetes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'K8SConfig' },
    detail: {
      tags: ['SystemAPI'],
      summary: 'Handle POST request for Kubernetes Config',
      description: 'Used to add kubernetes config to System',
      operationId: 'idPostK8SConfig',
    },
  })
  .delete('/api/system/kubernetes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['SystemAPI'],
      summary: 'Handle DELETE request for Kubernetes Config',
      description: 'Used to delete kubernetes config to System',
      operationId: 'idDeleteK8SConfig',
    },
  })
  .post('/api/system/kubernetes/contexts', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.idPostK8SContextsResponse200 },
    detail: {
      tags: ['SystemAPI'],
      summary: 'Handle POST requests for Kubernetes Context list',
      description: 'Returns the context list for a given k8s config',
      operationId: 'idPostK8SContexts',
    },
  })
  .get('/api/system/kubernetes/ping', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['SystemAPI'],
      summary: 'Handle GET request for Kubernetes ping',
      description: 'Fetches server version to simulate ping',
      operationId: 'idGetKubernetesPing',
    },
  })
  .get('/api/system/meshsync/grafana', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.idMeshSyncGrafanaResponse200 },
    detail: {
      tags: ['SystemAPI'],
      summary: 'Handle GET request for mesh-sync grafana',
      description: 'Fetches Prometheus and Grafana',
      operationId: 'idMeshSyncGrafana',
    },
  })
  .get('/api/system/meshsync/prometheus', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.idMeshSyncPrometheusResponse200 },
    detail: {
      tags: ['SystemAPI'],
      summary: 'Handle GET request for fetching prometheus',
      description: 'Fetches Prometheus',
      operationId: 'idMeshSyncPrometheus',
    },
  })
  .get('/api/system/sync', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Preference' },
    detail: {
      tags: ['SystemAPI'],
      summary: 'Handle GET request for config sync',
      description: 'Used to send session data to the UI for initial sync',
      operationId: 'idSystemSync',
    },
  })
  .get('/api/system/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Version' },
    detail: {
      tags: ['SystemAPI'],
      summary: 'Handle GET request for system/server version',
      description: 'Returns the running Meshery version',
      operationId: 'idGetSystemVersion',
    },
  })
  .post('/api/telemetry/metrics/board_import', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GrafanaBoard' },
    detail: {
      tags: ['PrometheusAPI'],
      summary: 'Handle POST request for Prometheus board import',
      description: 'Used for importing Grafana board for Prometheus',
      operationId: 'idPostPrometheusBoardImport',
    },
  })
  .post('/api/telemetry/metrics/boards', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.idPostPrometheusBoardBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['PrometheusAPI'],
      summary: 'Handle POST request for Prometheus board',
      description: 'Used to persist selected board and panels',
      operationId: 'idPostPrometheusBoard',
    },
  })
  .get('/api/telemetry/metrics/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Prometheus' },
    detail: {
      tags: ['PrometheusAPI'],
      summary: 'Handle GET for Prometheus configuration',
      description: 'Used for fetching Prometheus configuration',
      operationId: 'idGetPrometheusConfig',
    },
  })
  .post('/api/telemetry/metrics/config', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.idPostPrometheusConfigBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['PrometheusAPI'],
      summary: 'Handle POST for Prometheus configuration',
      description: 'Used for persisting Prometheus configuration',
      operationId: 'idPostPrometheusConfig',
    },
  })
  .delete('/api/telemetry/metrics/config', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['PrometheusAPI'],
      summary: 'Handle DELETE for Prometheus configuration',
      description: 'Used for deleting Prometheus configuration',
      operationId: 'idDeletePrometheusConfig',
    },
  })
  .get('/api/telemetry/metrics/grafana/boards', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.idGetGrafanaBoardsQuery,
    response: { 200: ApiModel.idGetGrafanaBoardsResponse200 },
    detail: {
      tags: ['GrafanaAPI'],
      summary: 'Handle GET request for Grafana boards',
      description: 'Used for fetching Grafana boards and panels',
      operationId: 'idGetGrafanaBoards',
    },
  })
  .post('/api/telemetry/metrics/grafana/boards', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['GrafanaAPI'],
      summary: 'Handle POST request for Grafana boards',
      description: 'Used for persist Grafana boards and panel selections',
      operationId: 'idPostGrafanaBoards',
    },
  })
  .get('/api/telemetry/metrics/grafana/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Grafana' },
    detail: {
      tags: ['GrafanaAPI'],
      summary: 'Handle GET request for Grafana configuration',
      description: 'Used for fetching Grafana configuration',
      operationId: 'idGetGrafanaConfig',
    },
  })
  .post('/api/telemetry/metrics/grafana/config', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GrafanaConfigParams',
    response: { 200: t.Void() },
    detail: {
      tags: ['GrafanaAPI'],
      summary: 'Handle POST request for Grafana configuration',
      description: 'Used for persisting Grafana configuration',
      operationId: 'idPostGrafanaConfig',
    },
  })
  .delete('/api/telemetry/metrics/grafana/config', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['GrafanaAPI'],
      summary: 'Handle DELETE request for Grafana configuration',
      description: 'Used for Delete Grafana configuration',
      operationId: 'idDeleteGrafanaConfig',
    },
  })
  .get('/api/telemetry/metrics/grafana/ping', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['GrafanaAPI'],
      summary: 'Handle GET request for Grafana ping',
      description: 'Used to initiate a Grafana ping',
      operationId: 'idGetGrafanaPing',
    },
  })
  .get('/api/telemetry/metrics/grafana/query', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['GrafanaAPI'],
      summary: 'Handle GET request for Grafana queries',
      description: 'Used for handling Grafana queries',
      operationId: 'idGetGrafanaQuery',
    },
  })
  .get('/api/telemetry/metrics/grafana/scan', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.idGetGrafanaResponse200 },
    detail: {
      tags: ['GrafanaAPI'],
      summary: 'Handle GET request for Grafana',
      description: 'Fetches and returns Grafana',
      operationId: 'idGetGrafana',
    },
  })
  .get('/api/telemetry/metrics/ping', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['PrometheusAPI'],
      summary: 'Handle GET request for Prometheus Ping',
      description: 'Used to ping prometheus',
      operationId: 'idGetPrometheusPing',
    },
  })
  .get('/api/telemetry/metrics/query', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['PrometheusAPI'],
      summary: 'Handle GET request for Prometheus Query',
      description: 'Used to prometheus queries',
      operationId: 'idGetPrometheusQuery',
    },
  })
  .get('/api/telemetry/metrics/static-board', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.idGetPrometheusStaticBoardResponse200 },
    detail: {
      tags: ['PrometheusAPI'],
      summary: 'Handle GET request for Prometheus static board',
      description: 'Used to fetch the static board',
      operationId: 'idGetPrometheusStaticBoard',
    },
  })
  .get('/api/user/login', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['UserAPI'],
      summary: 'Handlers GET request for User login',
      description: 'Redirects user for auth or issues session',
      operationId: 'idGetUserLogin',
    },
  })
  .get('/api/user/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['UserAPI'],
      summary: 'Handlers GET request for User logout',
      description: 'Redirects user for auth or issues session',
      operationId: 'idGetUserLogout',
    },
  })
  .get('/api/user/performance/profiles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PerformanceProfilesAPIResponse' },
    detail: {
      tags: ['PerformanceAPI'],
      summary: 'Handle GET requests for performance profiles',
      description: 'Returns the list of all the performance profiles saved by the current user',
      operationId: 'idGetPerformanceProfiles',
    },
  })
  .post('/api/user/performance/profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PerformanceProfileParameters',
    response: { 200: 'PerformanceProfile' },
    detail: {
      tags: ['PerformanceAPI'],
      summary: 'Handle POST requests for saving performance profile',
      description: "Save performance profile using the current provider's persistence mechanism",
      operationId: 'idSavePerformanceProfile',
    },
  })
  .get('/api/user/performance/profiles/results', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PerformanceResultsAPIResponse' },
    detail: {
      tags: ['PerformanceAPI'],
      summary: 'Handles GET requests for performance results',
      description: 'Returns pages of all the performance results from Remote Provider',
      operationId: 'idGetAllPerformanceResults',
    },
  })
  .get('/api/user/performance/profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idGetSinglePerformanceProfileParams,
    response: { 200: 'PerformanceProfile' },
    detail: {
      tags: ['PerformanceAPI'],
      summary: 'Handle GET requests for performance results of a profile',
      description: 'Returns single performance profile with the given id',
      operationId: 'idGetSinglePerformanceProfile',
    },
  })
  .delete('/api/user/performance/profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idDeletePerformanceProfileParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['PerformanceAPI'],
      summary: 'Handle Delete requests for performance profiles',
      description: 'Deletes a performance profile with the given id',
      operationId: 'idDeletePerformanceProfile',
    },
  })
  .get('/api/user/performance/profiles/:id/results', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idGETProfileResultsParams,
    response: { 200: 'PerformanceResultsAPIResponse' },
    detail: {
      tags: ['PerformanceAPI'],
      summary: 'Handle GET request for results of a profile',
      description: 'Fetchs pages of results from Remote Provider for the given id',
      operationId: 'idGETProfileResults',
    },
  })
  .get('/api/user/performance/profiles/:id/run', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idRunPerformanceTestParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['PerformanceAPI'],
      summary: 'Handle GET request to run a performance test',
      description: 'Runs the load test with the given parameters',
      operationId: 'idRunPerformanceTest',
    },
  })
  .get('/api/user/prefs', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Preference' },
    detail: {
      tags: ['UserAPI'],
      summary: 'Handle GET for User Load Test Preferences',
      description: 'Returns User Load Test Preferences',
      operationId: 'idGetUserTestPrefs',
    },
  })
  .post('/api/user/prefs', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Preference' },
    detail: {
      tags: ['UserAPI'],
      summary: 'Handle GET for User Load Test Preferences',
      description: 'Updates User Load Test Preferences',
      operationId: 'idPostUserTestPrefs',
    },
  })
  .get('/api/user/prefs/perf', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.idGetLoadPreferencesQuery,
    response: { 200: 'PerformanceTestConfig' },
    detail: {
      tags: ['UserAPI'],
      summary: 'Handle GET request for load test preferences',
      description: 'Used for fetching load test preferences',
      operationId: 'idGetLoadPreferences',
    },
  })
  .post('/api/user/prefs/perf', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PerformanceTestConfig',
    response: { 200: t.Void() },
    detail: {
      tags: ['UserAPI'],
      summary: 'Handle POST request for load test preferences',
      description: 'Used for persisting load test preferences',
      operationId: 'idPostLoadPreferences',
    },
  })
  .delete('/api/user/prefs/perf', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.idDeleteLoadPreferencesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['UserAPI'],
      summary: 'Handle DELETE request for load test preferences',
      description: 'Used for deleting load test preferences',
      operationId: 'idDeleteLoadPreferences',
    },
  })
  .get('/api/user/schedules', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SchedulesAPIResponse' },
    detail: {
      tags: ['SchedulesAPI'],
      summary: 'Handle GET reqeuest for Schedules',
      description: 'Returns the list of all the schedules saved by the current user',
      operationId: 'idGetSchedules',
    },
  })
  .post('/api/user/schedules', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Schedule' },
    detail: {
      tags: ['SchedulesAPI'],
      summary: 'Handle POST reqeuest for Schedules',
      description: "Save schedule using the current provider's persistence mechanism",
      operationId: 'idPostSchedules',
    },
  })
  .get('/api/user/schedules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idGetSingleScheduleParams,
    response: { 200: 'Schedule' },
    detail: {
      tags: ['SchedulesAPI'],
      summary: 'Handle GET reqeuest for Schedules',
      description: 'Fetches and returns the schedule with the given id',
      operationId: 'idGetSingleSchedule',
    },
  })
  .delete('/api/user/schedules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.idDeleteSchedulesParams,
    response: { 200: 'SchedulesAPIResponse' },
    detail: {
      tags: ['SchedulesAPI'],
      summary: 'Handle DELETE reqeuest for Schedules',
      description: 'Deletes a schedule with the given id',
      operationId: 'idDeleteSchedules',
    },
  })
  .get('/api/user/token', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['UserAPI'],
      summary: 'Handle GET request for tokens',
      description: 'Returns token from the actual provider in a file\nresposese:\n200:',
      operationId: 'idGetTokenProvider',
    },
  })
  .post('/api/user/token', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['UserAPI'],
      summary: 'Handle POST request for tokens',
      description: 'Receives token from the actual provider\nresposese:\n200:',
      operationId: 'idPostTokenProvider',
    },
  })
