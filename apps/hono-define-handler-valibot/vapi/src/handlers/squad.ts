import { Hono } from 'hono'
import {
  getSquadHandler,
  postSquadHandler,
  getSquadIdHandler,
  deleteSquadIdHandler,
  patchSquadIdHandler,
} from '../routes'

export const squadHandler = new Hono()
  .get(
    '/squad',
    getSquadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/squad',
    postSquadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/squad/:id',
    getSquadIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/squad/:id',
    deleteSquadIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/squad/:id',
    patchSquadIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
