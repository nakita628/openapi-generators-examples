import { Hono } from 'hono'
import { getModelsHandler, postModelsModelAnalyzeHandler } from '../routes'

export const modelsHandler = new Hono()
  .get(
    '/models',
    getModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/models/:model/analyze',
    postModelsModelAnalyzeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
