import { Hono } from 'hono'
import {
  getEdgeJobsHandler,
  getEdgeJobsIdHandler,
  putEdgeJobsIdHandler,
  deleteEdgeJobsIdHandler,
  getEdgeJobsIdFileHandler,
  getEdgeJobsIdTasksHandler,
  getEdgeJobsIdTasksTaskIDLogsHandler,
  postEdgeJobsIdTasksTaskIDLogsHandler,
  deleteEdgeJobsIdTasksTaskIDLogsHandler,
  postEdgeJobsCreateFileHandler,
  postEdgeJobsCreateStringHandler,
} from '../routes'

export const edgeJobsHandler = new Hono()
  .get(
    '/edge_jobs',
    getEdgeJobsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/edge_jobs/:id',
    getEdgeJobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/edge_jobs/:id',
    putEdgeJobsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/edge_jobs/:id',
    deleteEdgeJobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/edge_jobs/:id/file',
    getEdgeJobsIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/edge_jobs/:id/tasks',
    getEdgeJobsIdTasksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/edge_jobs/:id/tasks/:taskID/logs',
    getEdgeJobsIdTasksTaskIDLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/edge_jobs/:id/tasks/:taskID/logs',
    postEdgeJobsIdTasksTaskIDLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/edge_jobs/:id/tasks/:taskID/logs',
    deleteEdgeJobsIdTasksTaskIDLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/edge_jobs/create/file',
    postEdgeJobsCreateFileHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/edge_jobs/create/string',
    postEdgeJobsCreateStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
