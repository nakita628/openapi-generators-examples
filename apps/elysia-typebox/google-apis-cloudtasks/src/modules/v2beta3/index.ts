import { Elysia } from 'elysia'
import {
  AppEngineHttpQueueSchema,
  AppEngineHttpRequestSchema,
  AppEngineRoutingSchema,
  AttemptSchema,
  CreateTaskRequestSchema,
  EmptySchema,
  HeaderSchema,
  HeaderOverrideSchema,
  HttpRequestSchema,
  HttpTargetSchema,
  ListLocationsResponseSchema,
  ListQueuesResponseSchema,
  ListTasksResponseSchema,
  LocationSchema,
  OAuthTokenSchema,
  OidcTokenSchema,
  PathOverrideSchema,
  PullMessageSchema,
  QueryOverrideSchema,
  QueueSchema,
  QueueStatsSchema,
  RateLimitsSchema,
  RetryConfigSchema,
  StackdriverLoggingConfigSchema,
  StatusSchema,
  TaskSchema,
  UriOverrideSchema,
} from '../../components/schemas'
import { V2beta3Model } from './model'

export const v2beta3 = new Elysia()
  .model({
    AppEngineHttpQueue: AppEngineHttpQueueSchema,
    AppEngineHttpRequest: AppEngineHttpRequestSchema,
    AppEngineRouting: AppEngineRoutingSchema,
    Attempt: AttemptSchema,
    CreateTaskRequest: CreateTaskRequestSchema,
    Empty: EmptySchema,
    Header: HeaderSchema,
    HeaderOverride: HeaderOverrideSchema,
    HttpRequest: HttpRequestSchema,
    HttpTarget: HttpTargetSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListQueuesResponse: ListQueuesResponseSchema,
    ListTasksResponse: ListTasksResponseSchema,
    Location: LocationSchema,
    OAuthToken: OAuthTokenSchema,
    OidcToken: OidcTokenSchema,
    PathOverride: PathOverrideSchema,
    PullMessage: PullMessageSchema,
    QueryOverride: QueryOverrideSchema,
    Queue: QueueSchema,
    QueueStats: QueueStatsSchema,
    RateLimits: RateLimitsSchema,
    RetryConfig: RetryConfigSchema,
    StackdriverLoggingConfig: StackdriverLoggingConfigSchema,
    Status: StatusSchema,
    Task: TaskSchema,
    UriOverride: UriOverrideSchema,
  })
  .get('/v2beta3/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta3Model.cloudtasksProjectsLocationsQueuesTasksGetParams,
    query: V2beta3Model.cloudtasksProjectsLocationsQueuesTasksGetQuery,
    response: { 200: 'Task' },
    detail: {
      tags: ['projects'],
      description: 'Gets a task.',
      operationId: 'cloudtasks.projects.locations.queues.tasks.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v2beta3/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta3Model.cloudtasksProjectsLocationsQueuesTasksDeleteParams,
    query: V2beta3Model.cloudtasksProjectsLocationsQueuesTasksDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes a task. A task can be deleted if it is scheduled or dispatched. A task cannot be deleted if it has executed successfully or permanently failed.',
      operationId: 'cloudtasks.projects.locations.queues.tasks.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v2beta3/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2beta3Model.cloudtasksProjectsLocationsQueuesPatchParams,
    query: V2beta3Model.cloudtasksProjectsLocationsQueuesPatchQuery,
    body: 'Queue',
    response: { 200: 'Queue' },
    detail: {
      tags: ['projects'],
      description:
        'Updates a queue. This method creates the queue if it does not exist and updates the queue if it does exist. Queues created with this method allow tasks to live for a maximum of 31 days. After a task is 31 days old, the task will be deleted regardless of whether it was dispatched or not. WARNING: Using this method may have unintended side effects if you are using an App Engine `queue.yaml` or `queue.xml` file to manage your queues. Read [Overview of Queue Management and queue.yaml](https://cloud.google.com/tasks/docs/queue-yaml) before using this method.',
      operationId: 'cloudtasks.projects.locations.queues.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2beta3/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta3Model.cloudtasksProjectsLocationsListParams,
    query: V2beta3Model.cloudtasksProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'cloudtasks.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2beta3/:parent/queues', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta3Model.cloudtasksProjectsLocationsQueuesListParams,
    query: V2beta3Model.cloudtasksProjectsLocationsQueuesListQuery,
    response: { 200: 'ListQueuesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists queues. Queues are returned in lexicographical order.',
      operationId: 'cloudtasks.projects.locations.queues.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2beta3/:parent/queues', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2beta3Model.cloudtasksProjectsLocationsQueuesCreateParams,
    query: V2beta3Model.cloudtasksProjectsLocationsQueuesCreateQuery,
    body: 'Queue',
    response: { 200: 'Queue' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a queue. Queues created with this method allow tasks to live for a maximum of 31 days. After a task is 31 days old, the task will be deleted regardless of whether it was dispatched or not. WARNING: Using this method may have unintended side effects if you are using an App Engine `queue.yaml` or `queue.xml` file to manage your queues. Read [Overview of Queue Management and queue.yaml](https://cloud.google.com/tasks/docs/queue-yaml) before using this method.',
      operationId: 'cloudtasks.projects.locations.queues.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2beta3/:parent/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta3Model.cloudtasksProjectsLocationsQueuesTasksListParams,
    query: V2beta3Model.cloudtasksProjectsLocationsQueuesTasksListQuery,
    response: { 200: 'ListTasksResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the tasks in a queue. By default, only the BASIC view is retrieved due to performance considerations; response_view controls the subset of information which is returned. The tasks may be returned in any order. The ordering may change at any time.',
      operationId: 'cloudtasks.projects.locations.queues.tasks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2beta3/:parent/tasks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2beta3Model.cloudtasksProjectsLocationsQueuesTasksCreateParams,
    query: V2beta3Model.cloudtasksProjectsLocationsQueuesTasksCreateQuery,
    body: 'CreateTaskRequest',
    response: { 200: 'Task' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a task and adds it to a queue. Tasks cannot be updated after creation; there is no UpdateTask command. * The maximum task size is 100KB.',
      operationId: 'cloudtasks.projects.locations.queues.tasks.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
