import { Hono } from 'hono'
import {
  postShadowsV2BatchHandler,
  getShadowsV2HealthHandler,
  getShadowsV2VersionHandler,
  getShadowsV2TrackingIdHandler,
  putShadowsV2TrackingIdHandler,
  deleteShadowsV2TrackingIdHandler,
  getShadowsV2TrackingIdStateHandler,
  getShadowsV2TrackingIdStateSelectorHandler,
  getShadowsV4Handler,
} from '../routes'

export const shadowsHandler = new Hono()
  .post(
    '/shadows/v2/batch',
    postShadowsV2BatchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shadows/v2/health',
    getShadowsV2HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shadows/v2/version',
    getShadowsV2VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shadows/v2/:trackingId',
    getShadowsV2TrackingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/shadows/v2/:trackingId',
    putShadowsV2TrackingIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shadows/v2/:trackingId',
    deleteShadowsV2TrackingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shadows/v2/:trackingId/:state',
    getShadowsV2TrackingIdStateHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shadows/v2/:trackingId/:state/:selector',
    getShadowsV2TrackingIdStateSelectorHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shadows/v4',
    getShadowsV4Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
