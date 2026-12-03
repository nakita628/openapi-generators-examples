import { Elysia } from 'elysia'
import {
  AccessKeyCredentialsSchema,
  AdaptingOSStepSchema,
  ApplianceVersionSchema,
  AppliedLicenseSchema,
  AvailableUpdatesSchema,
  AwsSourceDetailsSchema,
  AwsSourceVmDetailsSchema,
  CloneJobSchema,
  CloneStepSchema,
  ComputeEngineTargetDefaultsSchema,
  ComputeEngineTargetDetailsSchema,
  ComputeSchedulingSchema,
  CutoverForecastSchema,
  CutoverJobSchema,
  CutoverStepSchema,
  CycleStepSchema,
  DatacenterConnectorSchema,
  GroupSchema,
  InitializingReplicationStepSchema,
  InstantiatingMigratedVMStepSchema,
  LinkSchema,
  ListCloneJobsResponseSchema,
  ListCutoverJobsResponseSchema,
  ListDatacenterConnectorsResponseSchema,
  ListGroupsResponseSchema,
  ListLocationsResponseSchema,
  ListMigratingVmsResponseSchema,
  ListOperationsResponseSchema,
  ListReplicationCyclesResponseSchema,
  ListSourcesResponseSchema,
  ListTargetProjectsResponseSchema,
  ListUtilizationReportsResponseSchema,
  LocalizedMessageSchema,
  LocationSchema,
  MigratingVmSchema,
  MigrationWarningSchema,
  NetworkInterfaceSchema,
  OperationSchema,
  PostProcessingStepSchema,
  PreparingVMDisksStepSchema,
  ReplicatingStepSchema,
  ReplicationCycleSchema,
  ReplicationSyncSchema,
  SchedulePolicySchema,
  SchedulingNodeAffinitySchema,
  ShuttingDownSourceVMStepSchema,
  SourceSchema,
  StatusSchema,
  TagSchema,
  TargetProjectSchema,
  TargetVMDetailsSchema,
  UpgradeStatusSchema,
  UtilizationReportSchema,
  VmUtilizationInfoSchema,
  VmUtilizationMetricsSchema,
  VmwareSourceDetailsSchema,
  VmwareVmDetailsSchema,
} from '../../components/schemas'
import { V1alpha1Model } from './model'

export const v1alpha1 = new Elysia()
  .model({
    AccessKeyCredentials: AccessKeyCredentialsSchema,
    AdaptingOSStep: AdaptingOSStepSchema,
    ApplianceVersion: ApplianceVersionSchema,
    AppliedLicense: AppliedLicenseSchema,
    AvailableUpdates: AvailableUpdatesSchema,
    AwsSourceDetails: AwsSourceDetailsSchema,
    AwsSourceVmDetails: AwsSourceVmDetailsSchema,
    CloneJob: CloneJobSchema,
    CloneStep: CloneStepSchema,
    ComputeEngineTargetDefaults: ComputeEngineTargetDefaultsSchema,
    ComputeEngineTargetDetails: ComputeEngineTargetDetailsSchema,
    ComputeScheduling: ComputeSchedulingSchema,
    CutoverForecast: CutoverForecastSchema,
    CutoverJob: CutoverJobSchema,
    CutoverStep: CutoverStepSchema,
    CycleStep: CycleStepSchema,
    DatacenterConnector: DatacenterConnectorSchema,
    Group: GroupSchema,
    InitializingReplicationStep: InitializingReplicationStepSchema,
    InstantiatingMigratedVMStep: InstantiatingMigratedVMStepSchema,
    Link: LinkSchema,
    ListCloneJobsResponse: ListCloneJobsResponseSchema,
    ListCutoverJobsResponse: ListCutoverJobsResponseSchema,
    ListDatacenterConnectorsResponse: ListDatacenterConnectorsResponseSchema,
    ListGroupsResponse: ListGroupsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListMigratingVmsResponse: ListMigratingVmsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListReplicationCyclesResponse: ListReplicationCyclesResponseSchema,
    ListSourcesResponse: ListSourcesResponseSchema,
    ListTargetProjectsResponse: ListTargetProjectsResponseSchema,
    ListUtilizationReportsResponse: ListUtilizationReportsResponseSchema,
    LocalizedMessage: LocalizedMessageSchema,
    Location: LocationSchema,
    MigratingVm: MigratingVmSchema,
    MigrationWarning: MigrationWarningSchema,
    NetworkInterface: NetworkInterfaceSchema,
    Operation: OperationSchema,
    PostProcessingStep: PostProcessingStepSchema,
    PreparingVMDisksStep: PreparingVMDisksStepSchema,
    ReplicatingStep: ReplicatingStepSchema,
    ReplicationCycle: ReplicationCycleSchema,
    ReplicationSync: ReplicationSyncSchema,
    SchedulePolicy: SchedulePolicySchema,
    SchedulingNodeAffinity: SchedulingNodeAffinitySchema,
    ShuttingDownSourceVMStep: ShuttingDownSourceVMStepSchema,
    Source: SourceSchema,
    Status: StatusSchema,
    Tag: TagSchema,
    TargetProject: TargetProjectSchema,
    TargetVMDetails: TargetVMDetailsSchema,
    UpgradeStatus: UpgradeStatusSchema,
    UtilizationReport: UtilizationReportSchema,
    VmUtilizationInfo: VmUtilizationInfoSchema,
    VmUtilizationMetrics: VmUtilizationMetricsSchema,
    VmwareSourceDetails: VmwareSourceDetailsSchema,
    VmwareVmDetails: VmwareVmDetailsSchema,
  })
  .get('/v1alpha1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsTargetProjectsGetParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsTargetProjectsGetQuery,
    response: { 200: 'TargetProject' },
    detail: {
      tags: ['projects'],
      description:
        'Gets details of a single TargetProject. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
      operationId: 'vmmigration.projects.locations.targetProjects.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1alpha1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsTargetProjectsDeleteParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsTargetProjectsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes a single TargetProject. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
      operationId: 'vmmigration.projects.locations.targetProjects.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1alpha1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsTargetProjectsPatchParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsTargetProjectsPatchQuery,
    body: 'TargetProject',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Updates the parameters of a single TargetProject. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
      operationId: 'vmmigration.projects.locations.targetProjects.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsListParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'vmmigration.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsOperationsListParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'vmmigration.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/cloneJobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsCloneJobsListParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsCloneJobsListQuery,
    response: { 200: 'ListCloneJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists CloneJobs of a given migrating VM.',
      operationId: 'vmmigration.projects.locations.sources.migratingVms.cloneJobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/cloneJobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsCloneJobsCreateParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsCloneJobsCreateQuery,
    body: 'CloneJob',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Initiates a Clone of a specific migrating VM.',
      operationId: 'vmmigration.projects.locations.sources.migratingVms.cloneJobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/cutoverJobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsCutoverJobsListParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsCutoverJobsListQuery,
    response: { 200: 'ListCutoverJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists CutoverJobs of a given migrating VM.',
      operationId: 'vmmigration.projects.locations.sources.migratingVms.cutoverJobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/cutoverJobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsCutoverJobsCreateParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsCutoverJobsCreateQuery,
    body: 'CutoverJob',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Initiates a Cutover of a specific migrating VM. The returned LRO is completed when the cutover job resource is created and the job is initiated.',
      operationId: 'vmmigration.projects.locations.sources.migratingVms.cutoverJobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/datacenterConnectors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsSourcesDatacenterConnectorsListParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesDatacenterConnectorsListQuery,
    response: { 200: 'ListDatacenterConnectorsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists DatacenterConnectors in a given Source.',
      operationId: 'vmmigration.projects.locations.sources.datacenterConnectors.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/datacenterConnectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsSourcesDatacenterConnectorsCreateParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesDatacenterConnectorsCreateQuery,
    body: 'DatacenterConnector',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new DatacenterConnector in a given Source.',
      operationId: 'vmmigration.projects.locations.sources.datacenterConnectors.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsGroupsListParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsGroupsListQuery,
    response: { 200: 'ListGroupsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Groups in a given project and location.',
      operationId: 'vmmigration.projects.locations.groups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/groups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsGroupsCreateParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsGroupsCreateQuery,
    body: 'Group',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Group in a given project and location.',
      operationId: 'vmmigration.projects.locations.groups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/migratingVms', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsListParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsListQuery,
    response: { 200: 'ListMigratingVmsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists MigratingVms in a given Source.',
      operationId: 'vmmigration.projects.locations.sources.migratingVms.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/migratingVms', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsCreateParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsCreateQuery,
    body: 'MigratingVm',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new MigratingVm in a given Source.',
      operationId: 'vmmigration.projects.locations.sources.migratingVms.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/replicationCycles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsReplicationCyclesListParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesMigratingVmsReplicationCyclesListQuery,
    response: { 200: 'ListReplicationCyclesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists ReplicationCycles in a given MigratingVM.',
      operationId: 'vmmigration.projects.locations.sources.migratingVms.replicationCycles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/sources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsSourcesListParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesListQuery,
    response: { 200: 'ListSourcesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Sources in a given project and location.',
      operationId: 'vmmigration.projects.locations.sources.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/sources', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsSourcesCreateParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesCreateQuery,
    body: 'Source',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Source in a given project and location.',
      operationId: 'vmmigration.projects.locations.sources.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/targetProjects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsTargetProjectsListParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsTargetProjectsListQuery,
    response: { 200: 'ListTargetProjectsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists TargetProjects in a given project. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
      operationId: 'vmmigration.projects.locations.targetProjects.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/targetProjects', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsTargetProjectsCreateParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsTargetProjectsCreateQuery,
    body: 'TargetProject',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new TargetProject in a given project. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
      operationId: 'vmmigration.projects.locations.targetProjects.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/utilizationReports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsSourcesUtilizationReportsListParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesUtilizationReportsListQuery,
    response: { 200: 'ListUtilizationReportsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Utilization Reports of the given Source.',
      operationId: 'vmmigration.projects.locations.sources.utilizationReports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/utilizationReports', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.vmmigrationProjectsLocationsSourcesUtilizationReportsCreateParams,
    query: V1alpha1Model.vmmigrationProjectsLocationsSourcesUtilizationReportsCreateQuery,
    body: 'UtilizationReport',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new UtilizationReport.',
      operationId: 'vmmigration.projects.locations.sources.utilizationReports.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
