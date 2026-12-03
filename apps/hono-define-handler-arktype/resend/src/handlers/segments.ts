import { Hono } from 'hono'
import {
  getSegmentsHandler,
  postSegmentsHandler,
  getSegmentsIdHandler,
  deleteSegmentsIdHandler,
  patchSegmentsIdHandler,
  getSegmentsIdContactsHandler,
} from '../routes'

export const segmentsHandler = new Hono()
  .get(
    '/segments',
    getSegmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/segments',
    postSegmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/segments/:id',
    getSegmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/segments/:id',
    deleteSegmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/segments/:id',
    patchSegmentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/segments/:id/contacts',
    getSegmentsIdContactsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
