import { Hono } from 'hono'
import {
  getRollupJobIdHandler,
  putRollupJobIdHandler,
  deleteRollupJobIdHandler,
  getRollupJobHandler,
  getRollupDataIdHandler,
  getRollupDataHandler,
  postRollupJobIdStartHandler,
  postRollupJobIdStopHandler,
} from '../routes'

export const rollupHandler = new Hono()
  .get(
    '/_rollup/job/:id',
    getRollupJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_rollup/job/:id',
    putRollupJobIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_rollup/job/:id',
    deleteRollupJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_rollup/job',
    getRollupJobHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_rollup/data/:id',
    getRollupDataIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_rollup/data',
    getRollupDataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_rollup/job/:id/_start',
    postRollupJobIdStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_rollup/job/:id/_stop',
    postRollupJobIdStopHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
