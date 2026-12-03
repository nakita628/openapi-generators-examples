import { Hono } from 'hono'
import {
  getSystemInfoHandler,
  getSystemNodesHandler,
  getSystemStatusHandler,
  postSystemUpgradeHandler,
  getSystemVersionHandler,
} from '../routes'

export const systemHandler = new Hono()
  .get(
    '/system/info',
    getSystemInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/nodes',
    getSystemNodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/status',
    getSystemStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/upgrade',
    postSystemUpgradeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/version',
    getSystemVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
