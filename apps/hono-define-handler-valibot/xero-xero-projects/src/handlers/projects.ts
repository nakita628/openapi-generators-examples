import { Hono } from 'hono'
import {
  getProjectsHandler,
  postProjectsHandler,
  getProjectsProjectIdHandler,
  putProjectsProjectIdHandler,
  patchProjectsProjectIdHandler,
  getProjectsProjectIdTasksHandler,
  postProjectsProjectIdTasksHandler,
  getProjectsProjectIdTasksTaskIdHandler,
  putProjectsProjectIdTasksTaskIdHandler,
  deleteProjectsProjectIdTasksTaskIdHandler,
  getProjectsProjectIdTimeHandler,
  postProjectsProjectIdTimeHandler,
  getProjectsProjectIdTimeTimeEntryIdHandler,
  putProjectsProjectIdTimeTimeEntryIdHandler,
  deleteProjectsProjectIdTimeTimeEntryIdHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/Projects',
    getProjectsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Projects',
    postProjectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Projects/:projectId',
    getProjectsProjectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Projects/:projectId',
    putProjectsProjectIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/Projects/:projectId',
    patchProjectsProjectIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Projects/:projectId/Tasks',
    getProjectsProjectIdTasksHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Projects/:projectId/Tasks',
    postProjectsProjectIdTasksHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Projects/:projectId/Tasks/:taskId',
    getProjectsProjectIdTasksTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Projects/:projectId/Tasks/:taskId',
    putProjectsProjectIdTasksTaskIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Projects/:projectId/Tasks/:taskId',
    deleteProjectsProjectIdTasksTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Projects/:projectId/Time',
    getProjectsProjectIdTimeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Projects/:projectId/Time',
    postProjectsProjectIdTimeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Projects/:projectId/Time/:timeEntryId',
    getProjectsProjectIdTimeTimeEntryIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Projects/:projectId/Time/:timeEntryId',
    putProjectsProjectIdTimeTimeEntryIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Projects/:projectId/Time/:timeEntryId',
    deleteProjectsProjectIdTimeTimeEntryIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
