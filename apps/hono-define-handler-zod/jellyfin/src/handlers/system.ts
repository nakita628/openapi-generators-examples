import { Hono } from 'hono'
import {
  getSystemActivityLogEntriesHandler,
  getSystemConfigurationHandler,
  postSystemConfigurationHandler,
  getSystemConfigurationKeyHandler,
  postSystemConfigurationKeyHandler,
  postSystemConfigurationBrandingHandler,
  getSystemConfigurationMetadataOptionsDefaultHandler,
  getSystemEndpointHandler,
  getSystemInfoHandler,
  getSystemInfoPublicHandler,
  getSystemInfoStorageHandler,
  getSystemLogsHandler,
  getSystemLogsLogHandler,
  getSystemPingHandler,
  postSystemPingHandler,
  postSystemRestartHandler,
  postSystemShutdownHandler,
} from '../routes'

export const systemHandler = new Hono()
  .get(
    '/System/ActivityLog/Entries',
    getSystemActivityLogEntriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/System/Configuration',
    getSystemConfigurationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/System/Configuration',
    postSystemConfigurationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/System/Configuration/:key',
    getSystemConfigurationKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/System/Configuration/:key',
    postSystemConfigurationKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/System/Configuration/Branding',
    postSystemConfigurationBrandingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/System/Configuration/MetadataOptions/Default',
    getSystemConfigurationMetadataOptionsDefaultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/System/Endpoint',
    getSystemEndpointHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/System/Info',
    getSystemInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/System/Info/Public',
    getSystemInfoPublicHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/System/Info/Storage',
    getSystemInfoStorageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/System/Logs',
    getSystemLogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/System/Logs/Log',
    getSystemLogsLogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/System/Ping',
    getSystemPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/System/Ping',
    postSystemPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/System/Restart',
    postSystemRestartHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/System/Shutdown',
    postSystemShutdownHandler(async (c) => { throw new Error('Not implemented') }),
  )
