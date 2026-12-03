import { Hono } from 'hono'
import {
  getTasksTaskIDRunsHandler,
  postTasksTaskIDRunsHandler,
  getTasksTaskIDRunsRunIDHandler,
  deleteTasksTaskIDRunsRunIDHandler,
  postTasksTaskIDRunsRunIDRetryHandler,
  getTasksTaskIDLogsHandler,
  getTasksTaskIDRunsRunIDLogsHandler,
  getTasksTaskIDLabelsHandler,
  postTasksTaskIDLabelsHandler,
  deleteTasksTaskIDLabelsLabelIDHandler,
  getTasksTaskIDMembersHandler,
  postTasksTaskIDMembersHandler,
  deleteTasksTaskIDMembersUserIDHandler,
  getTasksTaskIDOwnersHandler,
  postTasksTaskIDOwnersHandler,
  deleteTasksTaskIDOwnersUserIDHandler,
  getTasksHandler,
  postTasksHandler,
  getTasksTaskIDHandler,
  deleteTasksTaskIDHandler,
  patchTasksTaskIDHandler,
} from '../routes'

export const tasksHandler = new Hono()
  .get(
    '/tasks/:taskID/runs',
    getTasksTaskIDRunsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:taskID/runs',
    postTasksTaskIDRunsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskID/runs/:runID',
    getTasksTaskIDRunsRunIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tasks/:taskID/runs/:runID',
    deleteTasksTaskIDRunsRunIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:taskID/runs/:runID/retry',
    postTasksTaskIDRunsRunIDRetryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskID/logs',
    getTasksTaskIDLogsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskID/runs/:runID/logs',
    getTasksTaskIDRunsRunIDLogsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskID/labels',
    getTasksTaskIDLabelsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:taskID/labels',
    postTasksTaskIDLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tasks/:taskID/labels/:labelID',
    deleteTasksTaskIDLabelsLabelIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskID/members',
    getTasksTaskIDMembersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:taskID/members',
    postTasksTaskIDMembersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tasks/:taskID/members/:userID',
    deleteTasksTaskIDMembersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskID/owners',
    getTasksTaskIDOwnersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:taskID/owners',
    postTasksTaskIDOwnersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tasks/:taskID/owners/:userID',
    deleteTasksTaskIDOwnersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks',
    getTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks',
    postTasksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskID',
    getTasksTaskIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tasks/:taskID',
    deleteTasksTaskIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tasks/:taskID',
    patchTasksTaskIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
