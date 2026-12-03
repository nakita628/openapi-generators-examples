import { Hono } from 'hono'
import {
  getSentinelonePostureProvidersHandler,
  getSentinelonePostureProvidersIdHandler,
  putSentinelonePostureProvidersIdHandler,
  deleteSentinelonePostureProvidersIdHandler,
  patchSentinelonePostureProvidersIdHandler,
} from '../routes'

export const sentinelonePostureProvidersHandler = new Hono()
  .get(
    '/sentinelone_posture_providers',
    getSentinelonePostureProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sentinelone_posture_providers/:id',
    getSentinelonePostureProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sentinelone_posture_providers/:id',
    putSentinelonePostureProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sentinelone_posture_providers/:id',
    deleteSentinelonePostureProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sentinelone_posture_providers/:id',
    patchSentinelonePostureProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
