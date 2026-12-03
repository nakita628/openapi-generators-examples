import { Hono } from 'hono'
import {
  getTaskTemplatesHandler,
  getTaskTemplatesTaskTemplateGidHandler,
  deleteTaskTemplatesTaskTemplateGidHandler,
  postTaskTemplatesTaskTemplateGidInstantiateTaskHandler,
} from '../routes'

export const taskTemplatesHandler = new Hono()
  .get(
    '/task_templates',
    getTaskTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task_templates/:task_template_gid',
    getTaskTemplatesTaskTemplateGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/task_templates/:task_template_gid',
    deleteTaskTemplatesTaskTemplateGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/task_templates/:task_template_gid/instantiateTask',
    postTaskTemplatesTaskTemplateGidInstantiateTaskHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
