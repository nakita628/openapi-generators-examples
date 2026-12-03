import { Hono } from 'hono'
import {
  getBgpSessionsIdHandler,
  putBgpSessionsIdHandler,
  deleteBgpSessionsIdHandler,
} from '../routes'

export const bgpHandler = new Hono()
  .get(
    '/bgp/sessions/:id',
    getBgpSessionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bgp/sessions/:id',
    putBgpSessionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bgp/sessions/:id',
    deleteBgpSessionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
