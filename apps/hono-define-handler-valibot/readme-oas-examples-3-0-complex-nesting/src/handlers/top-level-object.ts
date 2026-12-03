import { Hono } from 'hono'
import { postTopLevelObjectOfEverythingHandler } from '../routes'

export const topLevelObjectHandler = new Hono().post(
  '/top-level-object/of-everything',
  postTopLevelObjectOfEverythingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
