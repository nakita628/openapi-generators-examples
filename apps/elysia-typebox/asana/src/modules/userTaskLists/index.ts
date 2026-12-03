import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  TaskCompactSchema,
  UserCompactSchema,
  UserTaskListCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { UserTaskListsModel } from './model'

export const userTaskLists = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    TaskCompact: TaskCompactSchema,
    UserCompact: UserCompactSchema,
    UserTaskListCompact: UserTaskListCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .get('/user_task_lists/:user_task_list_gid/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserTaskListsModel.getTasksForUserTaskListParams,
    query: UserTaskListsModel.getTasksForUserTaskListQuery,
    response: {
      200: UserTaskListsModel.getTasksForUserTaskListResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Get tasks from a user task list',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact list of tasks in a user’s My Tasks list.\n*Note: Access control is enforced for this endpoint as with all Asana API endpoints, meaning a user’s private tasks will be filtered out if the API-authenticated user does not have access to them.*\n*Note: Both complete and incomplete tasks are returned by default unless they are filtered out (for example, setting `completed_since=now` will return only incomplete tasks, which is the default view for “My Tasks” in Asana.)*',
      operationId: 'getTasksForUserTaskList',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    },
  })
  .get('/user_task_lists/:user_task_list_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserTaskListsModel.getUserTaskListParams,
    query: UserTaskListsModel.getUserTaskListQuery,
    response: {
      200: UserTaskListsModel.getUserTaskListResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['User task lists'],
      summary: 'Get a user task list',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the full record for a user task list.',
      operationId: 'getUserTaskList',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    },
  })
