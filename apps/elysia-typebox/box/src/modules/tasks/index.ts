import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  TaskSchema,
  TaskAssignmentSchema,
  TaskAssignmentsSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    Task: TaskSchema,
    TaskAssignment: TaskAssignmentSchema,
    TaskAssignments: TaskAssignmentsSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .post('/tasks', ({ body }) => { throw new Error('Not implemented') }, {
    body: TasksModel.post_tasksBody,
    response: {
      201: 'Task',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Create task',
      description:
        'Creates a single task on a file. This task is not assigned to any user and\nwill need to be assigned separately.',
      operationId: 'post_tasks',
    },
  })
  .get('/tasks/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.get_tasks_idParams,
    response: { 200: 'Task', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Tasks'],
      summary: 'Get task',
      description: 'Retrieves information about a specific task.',
      operationId: 'get_tasks_id',
    },
  })
  .put('/tasks/:task_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.put_tasks_idParams,
    body: TasksModel.put_tasks_idBody,
    response: {
      200: 'Task',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Update task',
      description:
        "Updates a task. This can be used to update a task's configuration, or to\nupdate its completion state.",
      operationId: 'put_tasks_id',
    },
  })
  .delete('/tasks/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.delete_tasks_idParams,
    response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Tasks'],
      summary: 'Remove task',
      description: 'Removes a task from a file.',
      operationId: 'delete_tasks_id',
    },
  })
  .get('/tasks/:task_id/assignments', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.get_tasks_id_assignmentsParams,
    response: {
      200: 'TaskAssignments',
      404: 'ClientError',
      500: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Task assignments'],
      summary: 'List task assignments',
      description: 'Lists all of the assignments for a given task.',
      operationId: 'get_tasks_id_assignments',
    },
  })
