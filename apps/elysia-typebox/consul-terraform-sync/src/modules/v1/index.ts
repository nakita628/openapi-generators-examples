import { Elysia } from 'elysia'
import {
  BufferPeriodSchema,
  CatalogServicesConditionSchema,
  ClusterStatusResponseSchema,
  ConditionSchema,
  ConsulKVConditionSchema,
  ConsulKVModuleInputSchema,
  ErrorSchema,
  ErrorResponseSchema,
  HealthCheckResponseSchema,
  MemberSchema,
  ModuleInputSchema,
  RequestIDSchema,
  RunSchema,
  ScheduleConditionSchema,
  ServicesConditionSchema,
  ServicesModuleInputSchema,
  TaskSchema,
  TaskDeleteResponseSchema,
  TaskRequestSchema,
  TaskResponseSchema,
  TasksResponseSchema,
  TerraformCloudWorkspaceSchema,
  VariableMapSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    BufferPeriod: BufferPeriodSchema,
    CatalogServicesCondition: CatalogServicesConditionSchema,
    ClusterStatusResponse: ClusterStatusResponseSchema,
    Condition: ConditionSchema,
    ConsulKVCondition: ConsulKVConditionSchema,
    ConsulKVModuleInput: ConsulKVModuleInputSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    HealthCheckResponse: HealthCheckResponseSchema,
    Member: MemberSchema,
    ModuleInput: ModuleInputSchema,
    RequestID: RequestIDSchema,
    Run: RunSchema,
    ScheduleCondition: ScheduleConditionSchema,
    ServicesCondition: ServicesConditionSchema,
    ServicesModuleInput: ServicesModuleInputSchema,
    Task: TaskSchema,
    TaskDeleteResponse: TaskDeleteResponseSchema,
    TaskRequest: TaskRequestSchema,
    TaskResponse: TaskResponseSchema,
    TasksResponse: TasksResponseSchema,
    TerraformCloudWorkspace: TerraformCloudWorkspaceSchema,
    VariableMap: VariableMapSchema,
  })
  .get('/v1/status/cluster', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ClusterStatusResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['status', 'enterprise'],
      summary: 'Gets cluster status when CTS is configured with high availability',
      description:
        'CTS Enterprise Only. Checks the current status of the CTS cluster and returns a list of cluster members and their associated metadata',
      operationId: 'getClusterStatus',
    },
  })
  .get('/v1/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthCheckResponse', default: 'HealthCheckResponse' },
    detail: {
      tags: ['health'],
      summary: 'Gets health status',
      description: 'Checks the health of CTS',
      operationId: 'getHealth',
    },
  })
  .get('/v1/tasks', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TasksResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['tasks'],
      summary: 'Gets all tasks',
      description: 'Retrieves information for all tasks',
      operationId: 'getAllTasks',
    },
  })
  .post('/v1/tasks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createTaskQuery,
    body: 'TaskRequest',
    response: { 200: 'TaskResponse', 201: 'TaskResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['tasks'],
      summary: 'Creates a new task',
      description: 'Creates a new task\n',
      operationId: 'createTask',
    },
  })
  .get('/v1/tasks/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTaskByNameParams,
    response: { 200: 'TaskResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['tasks'],
      summary: 'Gets a task by name',
      description: 'Retrieves information for a single task based on the name provided',
      operationId: 'getTaskByName',
    },
  })
  .delete('/v1/tasks/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTaskByNameParams,
    response: { 202: 'TaskDeleteResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['tasks'],
      summary: 'Marks a task for deletion',
      description:
        'Marks a single task for deletion based on the name provided. The task will be\ndeleted once it is not running.\n',
      operationId: 'deleteTaskByName',
    },
  })
