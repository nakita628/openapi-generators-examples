import { Hono } from 'hono'
import {
  getRegistryV2DevicesDeviceOrExternalIdHandler,
  putRegistryV2DevicesDeviceOrExternalIdHandler,
  deleteRegistryV2DevicesDeviceOrExternalIdHandler,
  getRegistryV2HealthHandler,
  getRegistryV2LicensesHandler,
  getRegistryV2VersionHandler,
  getRegistryV2AppIdDevicesHandler,
  postRegistryV2AppIdDevicesHandler,
  getRegistryV2AppIdLicenseCountHandler,
  postRegistryV2AppIdOneDeviceHandler,
  getRegistryV2JobIdResultsHandler,
  getRegistryV2JobIdStatusHandler,
  getRegistryV2TrackingIdHandler,
  deleteRegistryV2TrackingIdHandler,
  postRegistryV4ResourcesResourceTypeFindHandler,
} from '../routes'

export const registryHandler = new Hono()
  .get(
    '/registry/v2/devices/:deviceOrExternalId',
    getRegistryV2DevicesDeviceOrExternalIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/registry/v2/devices/:deviceOrExternalId',
    putRegistryV2DevicesDeviceOrExternalIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/registry/v2/devices/:deviceOrExternalId',
    deleteRegistryV2DevicesDeviceOrExternalIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registry/v2/health',
    getRegistryV2HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registry/v2/licenses',
    getRegistryV2LicensesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registry/v2/version',
    getRegistryV2VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registry/v2/:appId/devices',
    getRegistryV2AppIdDevicesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registry/v2/:appId/devices',
    postRegistryV2AppIdDevicesHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registry/v2/:appId/licenseCount',
    getRegistryV2AppIdLicenseCountHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registry/v2/:appId/one-device',
    postRegistryV2AppIdOneDeviceHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registry/v2/:jobId/results',
    getRegistryV2JobIdResultsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registry/v2/:jobId/status',
    getRegistryV2JobIdStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registry/v2/:trackingId',
    getRegistryV2TrackingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/registry/v2/:trackingId',
    deleteRegistryV2TrackingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registry/v4/resources/:resourceType/find',
    postRegistryV4ResourcesResourceTypeFindHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
