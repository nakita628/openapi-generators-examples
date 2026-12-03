import { Hono } from 'hono'
import {
  getProjectTemplatesProjectTemplateGidHandler,
  deleteProjectTemplatesProjectTemplateGidHandler,
  getProjectTemplatesHandler,
  postProjectTemplatesProjectTemplateGidInstantiateProjectHandler,
} from '../routes'

export const projectTemplatesHandler = new Hono()
  .get(
    '/project_templates/:project_template_gid',
    getProjectTemplatesProjectTemplateGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project_templates/:project_template_gid',
    deleteProjectTemplatesProjectTemplateGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/project_templates',
    getProjectTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/project_templates/:project_template_gid/instantiateProject',
    postProjectTemplatesProjectTemplateGidInstantiateProjectHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
