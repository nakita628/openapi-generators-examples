import { Hono } from 'hono'
import {
  getDimensionsNameHandler,
  postDimensionsNameHandler,
  deleteDimensionsNameHandler,
  patchDimensionsNameHandler,
  getDimensionsHandler,
} from '../routes'

export const dimensionsHandler = new Hono()
  .get(
    '/dimensions/:name',
    getDimensionsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dimensions/:name',
    postDimensionsNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dimensions/:name',
    deleteDimensionsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dimensions/:name',
    patchDimensionsNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dimensions',
    getDimensionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
