import { Hono } from 'hono'
import {
  getSectionsSectionGidHandler,
  putSectionsSectionGidHandler,
  deleteSectionsSectionGidHandler,
  postSectionsSectionGidAddTaskHandler,
  getSectionsSectionGidTasksHandler,
} from '../routes'

export const sectionsHandler = new Hono()
  .get(
    '/sections/:section_gid',
    getSectionsSectionGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sections/:section_gid',
    putSectionsSectionGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sections/:section_gid',
    deleteSectionsSectionGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sections/:section_gid/addTask',
    postSectionsSectionGidAddTaskHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sections/:section_gid/tasks',
    getSectionsSectionGidTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
