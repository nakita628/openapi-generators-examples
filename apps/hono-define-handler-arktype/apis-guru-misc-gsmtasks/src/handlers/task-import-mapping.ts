import { Hono } from 'hono'
import {
  getTaskImportMappingIndexHandler,
  postTaskImportMappingIndexHandler,
  getTaskImportMappingIdIndexHandler,
} from '../routes'

export const taskImportMappingHandler = new Hono()
  .get(
    '/task_import_mapping/',
    getTaskImportMappingIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/task_import_mapping/',
    postTaskImportMappingIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task_import_mapping/:id/',
    getTaskImportMappingIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
