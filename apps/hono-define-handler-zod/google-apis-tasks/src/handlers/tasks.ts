import { Hono } from 'hono'
import {
  postTasksV1ListsTasklistClearHandler,
  getTasksV1ListsTasklistTasksHandler,
  postTasksV1ListsTasklistTasksHandler,
  getTasksV1ListsTasklistTasksTaskHandler,
  putTasksV1ListsTasklistTasksTaskHandler,
  deleteTasksV1ListsTasklistTasksTaskHandler,
  patchTasksV1ListsTasklistTasksTaskHandler,
  postTasksV1ListsTasklistTasksTaskMoveHandler,
  getTasksV1UsersMeListsHandler,
  postTasksV1UsersMeListsHandler,
  getTasksV1UsersMeListsTasklistHandler,
  putTasksV1UsersMeListsTasklistHandler,
  deleteTasksV1UsersMeListsTasklistHandler,
  patchTasksV1UsersMeListsTasklistHandler,
} from '../routes'

export const tasksHandler = new Hono()
  .post(
    '/tasks/v1/lists/:tasklist/clear',
    postTasksV1ListsTasklistClearHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/v1/lists/:tasklist/tasks',
    getTasksV1ListsTasklistTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/v1/lists/:tasklist/tasks',
    postTasksV1ListsTasklistTasksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/v1/lists/:tasklist/tasks/:task',
    getTasksV1ListsTasklistTasksTaskHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/v1/lists/:tasklist/tasks/:task',
    putTasksV1ListsTasklistTasksTaskHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tasks/v1/lists/:tasklist/tasks/:task',
    deleteTasksV1ListsTasklistTasksTaskHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tasks/v1/lists/:tasklist/tasks/:task',
    patchTasksV1ListsTasklistTasksTaskHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/v1/lists/:tasklist/tasks/:task/move',
    postTasksV1ListsTasklistTasksTaskMoveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/v1/users/@me/lists',
    getTasksV1UsersMeListsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/v1/users/@me/lists',
    postTasksV1UsersMeListsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/v1/users/@me/lists/:tasklist',
    getTasksV1UsersMeListsTasklistHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/v1/users/@me/lists/:tasklist',
    putTasksV1UsersMeListsTasklistHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tasks/v1/users/@me/lists/:tasklist',
    deleteTasksV1UsersMeListsTasklistHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tasks/v1/users/@me/lists/:tasklist',
    patchTasksV1UsersMeListsTasklistHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
