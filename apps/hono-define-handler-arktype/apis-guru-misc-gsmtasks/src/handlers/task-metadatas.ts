import { Hono } from 'hono'
import { getTaskMetadatasIndexHandler, getTaskMetadatasIdIndexHandler } from '../routes'

export const taskMetadatasHandler = new Hono()
  .get(
    '/task_metadatas/',
    getTaskMetadatasIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task_metadatas/:id/',
    getTaskMetadatasIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
