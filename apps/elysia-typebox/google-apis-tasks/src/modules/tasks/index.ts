import { Elysia, t } from 'elysia'
import { TaskSchema, TaskListSchema, TaskListsSchema, TasksSchema } from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    Task: TaskSchema,
    TaskList: TaskListSchema,
    TaskLists: TaskListsSchema,
    Tasks: TasksSchema,
  })
  .post('/tasks/v1/lists/:tasklist/clear', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasksTasksClearParams,
    query: TasksModel.tasksTasksClearQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      description:
        "Clears all completed tasks from the specified task list. The affected tasks will be marked as 'hidden' and no longer be returned by default when retrieving all tasks for a task list.",
      operationId: 'tasks.tasks.clear',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
    },
  })
  .get('/tasks/v1/lists/:tasklist/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasksTasksListParams,
    query: TasksModel.tasksTasksListQuery,
    response: { 200: 'Tasks' },
    detail: {
      tags: ['tasks'],
      description: 'Returns all tasks in the specified task list.',
      operationId: 'tasks.tasks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks.readonly'],
        },
      ],
    },
  })
  .post('/tasks/v1/lists/:tasklist/tasks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasksTasksInsertParams,
    query: TasksModel.tasksTasksInsertQuery,
    body: 'Task',
    response: { 200: 'Task' },
    detail: {
      tags: ['tasks'],
      description: 'Creates a new task on the specified task list.',
      operationId: 'tasks.tasks.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
    },
  })
  .get('/tasks/v1/lists/:tasklist/tasks/:task', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasksTasksGetParams,
    query: TasksModel.tasksTasksGetQuery,
    response: { 200: 'Task' },
    detail: {
      tags: ['tasks'],
      description: 'Returns the specified task.',
      operationId: 'tasks.tasks.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks.readonly'],
        },
      ],
    },
  })
  .put('/tasks/v1/lists/:tasklist/tasks/:task', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasksTasksUpdateParams,
    query: TasksModel.tasksTasksUpdateQuery,
    body: 'Task',
    response: { 200: 'Task' },
    detail: {
      tags: ['tasks'],
      description: 'Updates the specified task.',
      operationId: 'tasks.tasks.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
    },
  })
  .delete('/tasks/v1/lists/:tasklist/tasks/:task', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasksTasksDeleteParams,
    query: TasksModel.tasksTasksDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['tasks'],
      description: 'Deletes the specified task from the task list.',
      operationId: 'tasks.tasks.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
    },
  })
  .patch('/tasks/v1/lists/:tasklist/tasks/:task', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasksTasksPatchParams,
    query: TasksModel.tasksTasksPatchQuery,
    body: 'Task',
    response: { 200: 'Task' },
    detail: {
      tags: ['tasks'],
      description: 'Updates the specified task. This method supports patch semantics.',
      operationId: 'tasks.tasks.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
    },
  })
  .post('/tasks/v1/lists/:tasklist/tasks/:task/move', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasksTasksMoveParams,
    query: TasksModel.tasksTasksMoveQuery,
    response: { 200: 'Task' },
    detail: {
      tags: ['tasks'],
      description:
        'Moves the specified task to another position in the task list. This can include putting it as a child task under a new parent and/or move it to a different position among its sibling tasks.',
      operationId: 'tasks.tasks.move',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
    },
  })
  .get('/tasks/v1/users/@me/lists', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.tasksTasklistsListQuery,
    response: { 200: 'TaskLists' },
    detail: {
      tags: ['tasklists'],
      description: "Returns all the authenticated user's task lists.",
      operationId: 'tasks.tasklists.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks.readonly'],
        },
      ],
    },
  })
  .post('/tasks/v1/users/@me/lists', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TasksModel.tasksTasklistsInsertQuery,
    body: 'TaskList',
    response: { 200: 'TaskList' },
    detail: {
      tags: ['tasklists'],
      description: "Creates a new task list and adds it to the authenticated user's task lists.",
      operationId: 'tasks.tasklists.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
    },
  })
  .get('/tasks/v1/users/@me/lists/:tasklist', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasksTasklistsGetParams,
    query: TasksModel.tasksTasklistsGetQuery,
    response: { 200: 'TaskList' },
    detail: {
      tags: ['tasklists'],
      description: "Returns the authenticated user's specified task list.",
      operationId: 'tasks.tasklists.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks.readonly'],
        },
      ],
    },
  })
  .put('/tasks/v1/users/@me/lists/:tasklist', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasksTasklistsUpdateParams,
    query: TasksModel.tasksTasklistsUpdateQuery,
    body: 'TaskList',
    response: { 200: 'TaskList' },
    detail: {
      tags: ['tasklists'],
      description: "Updates the authenticated user's specified task list.",
      operationId: 'tasks.tasklists.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
    },
  })
  .delete('/tasks/v1/users/@me/lists/:tasklist', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasksTasklistsDeleteParams,
    query: TasksModel.tasksTasklistsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['tasklists'],
      description: "Deletes the authenticated user's specified task list.",
      operationId: 'tasks.tasklists.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
    },
  })
  .patch('/tasks/v1/users/@me/lists/:tasklist', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasksTasklistsPatchParams,
    query: TasksModel.tasksTasklistsPatchQuery,
    body: 'TaskList',
    response: { 200: 'TaskList' },
    detail: {
      tags: ['tasklists'],
      description:
        "Updates the authenticated user's specified task list. This method supports patch semantics.",
      operationId: 'tasks.tasklists.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
    },
  })
