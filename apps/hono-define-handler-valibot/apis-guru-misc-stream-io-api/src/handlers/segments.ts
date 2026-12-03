import { Hono } from 'hono'
import {
  getSegmentsHandler,
  postSegmentsHandler,
  putSegmentsIdHandler,
  deleteSegmentsIdHandler,
} from '../routes'

export const segmentsHandler = new Hono()
  .get(
    '/segments',
    getSegmentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/segments',
    postSegmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/segments/:id',
    putSegmentsIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/segments/:id',
    deleteSegmentsIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
