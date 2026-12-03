import { Elysia } from 'elysia'
import {
  AcceleratorSchema,
  ActionConditionSchema,
  AgentInfoSchema,
  AgentMetadataSchema,
  AgentTaskSchema,
  AgentTaskInfoSchema,
  AgentTimingInfoSchema,
  AllocationPolicySchema,
  AttachedDiskSchema,
  BarrierSchema,
  ComputeResourceSchema,
  ContainerSchema,
  DiskSchema,
  EmptySchema,
  EnvironmentSchema,
  GCSSchema,
  InstancePolicySchema,
  InstancePolicyOrTemplateSchema,
  InstanceStatusSchema,
  JobSchema,
  JobNotificationSchema,
  JobStatusSchema,
  KMSEnvMapSchema,
  LifecyclePolicySchema,
  ListJobsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListTasksResponseSchema,
  LocationSchema,
  LocationPolicySchema,
  LogsPolicySchema,
  MessageSchema,
  NFSSchema,
  NetworkInterfaceSchema,
  NetworkPolicySchema,
  OperationSchema,
  PlacementPolicySchema,
  ReportAgentStateRequestSchema,
  ReportAgentStateResponseSchema,
  RunnableSchema,
  ScriptSchema,
  ServiceAccountSchema,
  StatusSchema,
  StatusEventSchema,
  TaskSchema,
  TaskExecutionSchema,
  TaskGroupSchema,
  TaskGroupStatusSchema,
  TaskSpecSchema,
  TaskStatusSchema,
  VolumeSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Accelerator: AcceleratorSchema,
    ActionCondition: ActionConditionSchema,
    AgentInfo: AgentInfoSchema,
    AgentMetadata: AgentMetadataSchema,
    AgentTask: AgentTaskSchema,
    AgentTaskInfo: AgentTaskInfoSchema,
    AgentTimingInfo: AgentTimingInfoSchema,
    AllocationPolicy: AllocationPolicySchema,
    AttachedDisk: AttachedDiskSchema,
    Barrier: BarrierSchema,
    ComputeResource: ComputeResourceSchema,
    Container: ContainerSchema,
    Disk: DiskSchema,
    Empty: EmptySchema,
    Environment: EnvironmentSchema,
    GCS: GCSSchema,
    InstancePolicy: InstancePolicySchema,
    InstancePolicyOrTemplate: InstancePolicyOrTemplateSchema,
    InstanceStatus: InstanceStatusSchema,
    Job: JobSchema,
    JobNotification: JobNotificationSchema,
    JobStatus: JobStatusSchema,
    KMSEnvMap: KMSEnvMapSchema,
    LifecyclePolicy: LifecyclePolicySchema,
    ListJobsResponse: ListJobsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListTasksResponse: ListTasksResponseSchema,
    Location: LocationSchema,
    LocationPolicy: LocationPolicySchema,
    LogsPolicy: LogsPolicySchema,
    Message: MessageSchema,
    NFS: NFSSchema,
    NetworkInterface: NetworkInterfaceSchema,
    NetworkPolicy: NetworkPolicySchema,
    Operation: OperationSchema,
    PlacementPolicy: PlacementPolicySchema,
    ReportAgentStateRequest: ReportAgentStateRequestSchema,
    ReportAgentStateResponse: ReportAgentStateResponseSchema,
    Runnable: RunnableSchema,
    Script: ScriptSchema,
    ServiceAccount: ServiceAccountSchema,
    Status: StatusSchema,
    StatusEvent: StatusEventSchema,
    Task: TaskSchema,
    TaskExecution: TaskExecutionSchema,
    TaskGroup: TaskGroupSchema,
    TaskGroupStatus: TaskGroupStatusSchema,
    TaskSpec: TaskSpecSchema,
    TaskStatus: TaskStatusSchema,
    Volume: VolumeSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.batchProjectsLocationsOperationsGetParams,
    query: V1Model.batchProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'batch.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.batchProjectsLocationsOperationsDeleteParams,
    query: V1Model.batchProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'batch.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.batchProjectsLocationsListParams,
    query: V1Model.batchProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'batch.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.batchProjectsLocationsOperationsListParams,
    query: V1Model.batchProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'batch.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.batchProjectsLocationsJobsListParams,
    query: V1Model.batchProjectsLocationsJobsListQuery,
    response: { 200: 'ListJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List all Jobs for a project within a region.',
      operationId: 'batch.projects.locations.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/jobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.batchProjectsLocationsJobsCreateParams,
    query: V1Model.batchProjectsLocationsJobsCreateQuery,
    body: 'Job',
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description: 'Create a Job.',
      operationId: 'batch.projects.locations.jobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/state:report', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.batchProjectsLocationsStateReportParams,
    query: V1Model.batchProjectsLocationsStateReportQuery,
    body: 'ReportAgentStateRequest',
    response: { 200: 'ReportAgentStateResponse' },
    detail: {
      tags: ['projects'],
      description: "Report agent's state, e.g. agent status and tasks information",
      operationId: 'batch.projects.locations.state.report',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.batchProjectsLocationsJobsTaskGroupsTasksListParams,
    query: V1Model.batchProjectsLocationsJobsTaskGroupsTasksListQuery,
    response: { 200: 'ListTasksResponse' },
    detail: {
      tags: ['projects'],
      description: 'List Tasks associated with a job.',
      operationId: 'batch.projects.locations.jobs.taskGroups.tasks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
