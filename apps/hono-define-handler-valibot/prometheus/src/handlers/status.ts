import { Hono } from 'hono'
import {
  getStatusConfigHandler,
  getStatusRuntimeinfoHandler,
  getStatusBuildinfoHandler,
  getStatusFlagsHandler,
  getStatusTsdbHandler,
  getStatusTsdbBlocksHandler,
  getStatusWalreplayHandler,
  getStatusSelfMetricsHandler,
} from '../routes'

export const statusHandler = new Hono()
  .get(
    '/status/config',
    getStatusConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status/runtimeinfo',
    getStatusRuntimeinfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status/buildinfo',
    getStatusBuildinfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status/flags',
    getStatusFlagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status/tsdb',
    getStatusTsdbHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status/tsdb/blocks',
    getStatusTsdbBlocksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status/walreplay',
    getStatusWalreplayHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status/self_metrics',
    getStatusSelfMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
