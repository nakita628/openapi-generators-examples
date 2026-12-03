import { Hono } from 'hono'
import {
  getDevicesIdHandler,
  putDevicesIdHandler,
  deleteDevicesIdHandler,
  postDevicesIdActionsHandler,
  getDevicesIdBandwidthHandler,
  getDevicesIdBgpNeighborsHandler,
  getDevicesIdBgpSessionsHandler,
  postDevicesIdBgpSessionsHandler,
  getDevicesIdCustomdataHandler,
  getDevicesIdDiagnosticsScreenshotHandler,
  getDevicesIdDiagnosticsHealthRollupHandler,
  getDevicesIdEventsHandler,
  getDevicesIdFirmwareSetsHandler,
  getDevicesIdIpsHandler,
  postDevicesIdIpsHandler,
  getDevicesIdMetadataHandler,
  getDevicesIdSshKeysHandler,
  getDevicesIdTrafficHandler,
  getDevicesIdUsagesHandler,
  getDevicesIdUserdataHandler,
  getDevicesInstanceIdIpsIdCustomdataHandler,
} from '../routes'

export const devicesHandler = new Hono()
  .get(
    '/devices/:id',
    getDevicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:id',
    putDevicesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/devices/:id',
    deleteDevicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:id/actions',
    postDevicesIdActionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/bandwidth',
    getDevicesIdBandwidthHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/bgp/neighbors',
    getDevicesIdBgpNeighborsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/bgp/sessions',
    getDevicesIdBgpSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:id/bgp/sessions',
    postDevicesIdBgpSessionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/customdata',
    getDevicesIdCustomdataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/diagnostics/screenshot',
    getDevicesIdDiagnosticsScreenshotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/diagnostics/health/rollup',
    getDevicesIdDiagnosticsHealthRollupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/events',
    getDevicesIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/firmware-sets',
    getDevicesIdFirmwareSetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/ips',
    getDevicesIdIpsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:id/ips',
    postDevicesIdIpsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/metadata',
    getDevicesIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/ssh-keys',
    getDevicesIdSshKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/traffic',
    getDevicesIdTrafficHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/usages',
    getDevicesIdUsagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/userdata',
    getDevicesIdUserdataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:instance_id/ips/:id/customdata',
    getDevicesInstanceIdIpsIdCustomdataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
