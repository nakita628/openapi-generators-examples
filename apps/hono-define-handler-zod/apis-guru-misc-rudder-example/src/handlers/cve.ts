import { Hono } from 'hono'
import {
  getCveHandler,
  postCveCheckHandler,
  getCveCheckConfigHandler,
  postCveCheckConfigHandler,
  getCveCheckLastHandler,
  postCveListHandler,
  postCveUpdateIndexHandler,
  postCveUpdateFsHandler,
} from '../routes'

export const cveHandler = new Hono()
  .get(
    '/cve',
    getCveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cve/check',
    postCveCheckHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cve/check/config',
    getCveCheckConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cve/check/config',
    postCveCheckConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cve/check/last',
    getCveCheckLastHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cve/list',
    postCveListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cve/update/',
    postCveUpdateIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cve/update/fs',
    postCveUpdateFsHandler(async (c) => { throw new Error('Not implemented') }),
  )
