import { Hono } from 'hono'
import {
  getAnythingIdHandler,
  postAnythingIdHandler,
  getAnythingIdActionHandler,
  getAnythingIdActionIdHandler,
  getAnythingIdOverrideHandler,
} from '../routes'

export const anythingHandler = new Hono()
  .get(
    '/anything/:id',
    getAnythingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anything/:id',
    postAnythingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/:id/:action',
    getAnythingIdActionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/:id/:action/:id',
    getAnythingIdActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anything/:id/override',
    getAnythingIdOverrideHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
