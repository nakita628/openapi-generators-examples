import { Hono } from 'hono'
import {
  getStructuredOutputHandler,
  postStructuredOutputHandler,
  getStructuredOutputIdHandler,
  deleteStructuredOutputIdHandler,
  patchStructuredOutputIdHandler,
  postStructuredOutputRunHandler,
} from '../routes'

export const structuredOutputHandler = new Hono()
  .get(
    '/structured-output',
    getStructuredOutputHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/structured-output',
    postStructuredOutputHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/structured-output/:id',
    getStructuredOutputIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/structured-output/:id',
    deleteStructuredOutputIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/structured-output/:id',
    patchStructuredOutputIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/structured-output/run',
    postStructuredOutputRunHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
