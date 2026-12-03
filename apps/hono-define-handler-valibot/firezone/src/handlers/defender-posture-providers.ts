import { Hono } from 'hono'
import {
  getDefenderPostureProvidersIdHandler,
  putDefenderPostureProvidersIdHandler,
  deleteDefenderPostureProvidersIdHandler,
  patchDefenderPostureProvidersIdHandler,
  getDefenderPostureProvidersHandler,
} from '../routes'

export const defenderPostureProvidersHandler = new Hono()
  .get(
    '/defender_posture_providers/:id',
    getDefenderPostureProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/defender_posture_providers/:id',
    putDefenderPostureProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/defender_posture_providers/:id',
    deleteDefenderPostureProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/defender_posture_providers/:id',
    patchDefenderPostureProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/defender_posture_providers',
    getDefenderPostureProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
