import { Hono } from 'hono'
import { getPlusModelsHandler, postPlusValidateHandler } from '../routes'

export const plusHandler = new Hono()
  .get(
    '/plus/models',
    getPlusModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/plus/validate',
    postPlusValidateHandler(async (c) => { throw new Error('Not implemented') }),
  )
