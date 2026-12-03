import { Hono } from 'hono'
import {
  putAnythingTopLevelArrayHandler,
  postAnythingTopLevelArrayHandler,
  postAnythingTopLevelObjectSimpleHandler,
} from '../routes'

export const anythingHandler = new Hono()
  .put(
    '/anything/top-level-array',
    putAnythingTopLevelArrayHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/top-level-array',
    postAnythingTopLevelArrayHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/top-level-object/simple',
    postAnythingTopLevelObjectSimpleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
