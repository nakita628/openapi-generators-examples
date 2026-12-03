import { Hono } from 'hono'
import {
  getTaskFormsIndexHandler,
  postTaskFormsIndexHandler,
  getTaskFormsIdIndexHandler,
  putTaskFormsIdIndexHandler,
  deleteTaskFormsIdIndexHandler,
  patchTaskFormsIdIndexHandler,
} from '../routes'

export const taskFormsHandler = new Hono()
  .get(
    '/task_forms/',
    getTaskFormsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/task_forms/',
    postTaskFormsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task_forms/:id/',
    getTaskFormsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/task_forms/:id/',
    putTaskFormsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/task_forms/:id/',
    deleteTaskFormsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/task_forms/:id/',
    patchTaskFormsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
