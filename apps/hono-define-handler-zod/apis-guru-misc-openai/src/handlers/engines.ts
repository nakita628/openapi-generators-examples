import { Hono } from 'hono'
import {
  getEnginesHandler,
  getEnginesEngineIdHandler,
  postEnginesEngineIdSearchHandler,
} from '../routes'

export const enginesHandler = new Hono()
  .get(
    '/engines',
    getEnginesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/engines/:engine_id',
    getEnginesEngineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/engines/:engine_id/search',
    postEnginesEngineIdSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
