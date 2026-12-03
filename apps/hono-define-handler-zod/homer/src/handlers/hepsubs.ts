import { Hono } from 'hono'
import {
  getHepsubsHandler,
  postHepsubsHandler,
  getHepsubsHepsubIdHandler,
  putHepsubsHepsubIdHandler,
  deleteHepsubsHepsubIdHandler,
} from '../routes'

export const hepsubsHandler = new Hono()
  .get(
    '/hepsubs',
    getHepsubsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hepsubs',
    postHepsubsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hepsubs/:hepsubId',
    getHepsubsHepsubIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/hepsubs/:hepsubId',
    putHepsubsHepsubIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/hepsubs/:hepsubId',
    deleteHepsubsHepsubIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
