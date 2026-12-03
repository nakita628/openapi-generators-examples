import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  TaskAssignmentSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { TaskAssignmentsModel } from './model'

export const taskAssignments = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    TaskAssignment: TaskAssignmentSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .post('/task_assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: TaskAssignmentsModel.post_task_assignmentsBody,
    response: {
      201: 'TaskAssignment',
      403: 'ClientError',
      404: 'ClientError',
      500: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Task assignments'],
      summary: 'Assign task',
      description:
        'Assigns a task to a user.\n\nA task can be assigned to more than one user by creating multiple\nassignments.',
      operationId: 'post_task_assignments',
    },
  })
  .get('/task_assignments/:task_assignment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TaskAssignmentsModel.get_task_assignments_idParams,
    response: { 200: 'TaskAssignment', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Task assignments'],
      summary: 'Get task assignment',
      description: 'Retrieves information about a task assignment.',
      operationId: 'get_task_assignments_id',
    },
  })
  .put('/task_assignments/:task_assignment_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TaskAssignmentsModel.put_task_assignments_idParams,
    body: TaskAssignmentsModel.put_task_assignments_idBody,
    response: {
      200: 'TaskAssignment',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Task assignments'],
      summary: 'Update task assignment',
      description:
        'Updates a task assignment. This endpoint can be\nused to update the state of a task assigned to a user.',
      operationId: 'put_task_assignments_id',
    },
  })
  .delete('/task_assignments/:task_assignment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TaskAssignmentsModel.delete_task_assignments_idParams,
    response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Task assignments'],
      summary: 'Unassign task',
      description: 'Deletes a specific task assignment.',
      operationId: 'delete_task_assignments_id',
    },
  })
