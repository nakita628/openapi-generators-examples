import { Hono } from 'hono'
import {
  getSophosPostureProvidersHandler,
  getSophosPostureProvidersIdHandler,
  putSophosPostureProvidersIdHandler,
  deleteSophosPostureProvidersIdHandler,
  patchSophosPostureProvidersIdHandler,
} from '../routes'

export const sophosPostureProvidersHandler = new Hono()
  .get(
    '/sophos_posture_providers',
    getSophosPostureProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sophos_posture_providers/:id',
    getSophosPostureProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sophos_posture_providers/:id',
    putSophosPostureProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sophos_posture_providers/:id',
    deleteSophosPostureProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sophos_posture_providers/:id',
    patchSophosPostureProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
