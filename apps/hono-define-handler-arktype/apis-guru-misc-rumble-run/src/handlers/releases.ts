import { Hono } from 'hono'
import {
  getReleasesAgentVersionHandler,
  getReleasesPlatformVersionHandler,
  getReleasesScannerVersionHandler,
} from '../routes'

export const releasesHandler = new Hono()
  .get(
    '/releases/agent/version',
    getReleasesAgentVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/releases/platform/version',
    getReleasesPlatformVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/releases/scanner/version',
    getReleasesScannerVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
