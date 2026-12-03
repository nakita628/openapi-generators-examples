import { Hono } from 'hono'
import {
  getProjectBriefsProjectBriefGidHandler,
  putProjectBriefsProjectBriefGidHandler,
  deleteProjectBriefsProjectBriefGidHandler,
} from '../routes'

export const projectBriefsHandler = new Hono()
  .get(
    '/project_briefs/:project_brief_gid',
    getProjectBriefsProjectBriefGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project_briefs/:project_brief_gid',
    putProjectBriefsProjectBriefGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project_briefs/:project_brief_gid',
    deleteProjectBriefsProjectBriefGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
