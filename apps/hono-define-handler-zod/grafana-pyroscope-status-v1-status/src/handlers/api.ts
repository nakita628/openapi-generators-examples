import { Hono } from 'hono'
import {
  getApiV1StatusBuildinfoHandler,
  getApiV1StatusConfigHandler,
  getApiV1StatusConfigDefaultHandler,
  getApiV1StatusConfigDiffHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/status/buildinfo',
    getApiV1StatusBuildinfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/status/config',
    getApiV1StatusConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/status/config/default',
    getApiV1StatusConfigDefaultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/status/config/diff',
    getApiV1StatusConfigDiffHandler(async (c) => { throw new Error('Not implemented') }),
  )
