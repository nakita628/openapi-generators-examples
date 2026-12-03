import { Hono } from 'hono'
import {
  getUserTaskListsUserTaskListGidTasksHandler,
  getUserTaskListsUserTaskListGidHandler,
} from '../routes'

export const userTaskListsHandler = new Hono()
  .get(
    '/user_task_lists/:user_task_list_gid/tasks',
    getUserTaskListsUserTaskListGidTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_task_lists/:user_task_list_gid',
    getUserTaskListsUserTaskListGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
