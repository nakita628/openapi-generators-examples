import { Hono } from 'hono'
import {
  postBinHandler,
  getBinIdHandler,
  putBinIdHandler,
  deleteBinIdHandler,
  patchBinIdHandler,
} from '../routes'

export const binHandler = new Hono()
  .post(
    '/bin',
    postBinHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bin/:id',
    getBinIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bin/:id',
    putBinIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bin/:id',
    deleteBinIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/bin/:id',
    patchBinIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
