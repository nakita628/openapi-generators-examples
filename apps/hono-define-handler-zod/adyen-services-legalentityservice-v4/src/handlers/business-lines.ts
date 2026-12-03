import { Hono } from 'hono'
import {
  postBusinessLinesHandler,
  getBusinessLinesIdHandler,
  deleteBusinessLinesIdHandler,
  patchBusinessLinesIdHandler,
} from '../routes'

export const businessLinesHandler = new Hono()
  .post(
    '/businessLines',
    postBusinessLinesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/businessLines/:id',
    getBusinessLinesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/businessLines/:id',
    deleteBusinessLinesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/businessLines/:id',
    patchBusinessLinesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
