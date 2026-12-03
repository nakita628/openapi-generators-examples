import { Hono } from 'hono'
import {
  getTaskImportIndexHandler,
  postTaskImportIndexHandler,
  getTaskImportIdIndexHandler,
} from '../routes'

export const taskImportHandler = new Hono()
  .get(
    '/task_import/',
    getTaskImportIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/task_import/',
    postTaskImportIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task_import/:id/',
    getTaskImportIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
