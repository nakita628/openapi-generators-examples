import { Hono } from 'hono'
import {
  getApiSpecificationHandler,
  postApiSpecificationHandler,
  putApiSpecificationIdHandler,
  deleteApiSpecificationIdHandler,
} from '../routes'

export const apiSpecificationHandler = new Hono()
  .get(
    '/api-specification',
    getApiSpecificationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api-specification',
    postApiSpecificationHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api-specification/:id',
    putApiSpecificationIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api-specification/:id',
    deleteApiSpecificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
