import { Hono } from 'hono'
import {
  postTaskAssignmentsHandler,
  getTaskAssignmentsTaskAssignmentIdHandler,
  putTaskAssignmentsTaskAssignmentIdHandler,
  deleteTaskAssignmentsTaskAssignmentIdHandler,
} from '../routes'

export const taskAssignmentsHandler = new Hono()
  .post(
    '/task_assignments',
    postTaskAssignmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task_assignments/:task_assignment_id',
    getTaskAssignmentsTaskAssignmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/task_assignments/:task_assignment_id',
    putTaskAssignmentsTaskAssignmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/task_assignments/:task_assignment_id',
    deleteTaskAssignmentsTaskAssignmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
