import { Hono } from 'hono'
import {
  getDynamicContentsHandler,
  postDynamicContentsHandler,
  getDynamicContentsIdHandler,
  putDynamicContentsIdHandler,
  deleteDynamicContentsIdHandler,
} from '../routes'

export const dynamicContentsHandler = new Hono()
  .get(
    '/dynamic_contents',
    getDynamicContentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dynamic_contents',
    postDynamicContentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dynamic_contents/:id',
    getDynamicContentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dynamic_contents/:id',
    putDynamicContentsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dynamic_contents/:id',
    deleteDynamicContentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
