import { Hono } from 'hono'
import {
  getRelationsHandler,
  postRelationsHandler,
  getRelationsIdHandler,
  deleteRelationsIdHandler,
  patchRelationsIdHandler,
} from '../routes'

export const relationsHandler = new Hono()
  .get(
    '/relations',
    getRelationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/relations',
    postRelationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/relations/:id',
    getRelationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/relations/:id',
    deleteRelationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/relations/:id',
    patchRelationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
