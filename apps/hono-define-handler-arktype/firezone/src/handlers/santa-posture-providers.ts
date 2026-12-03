import { Hono } from 'hono'
import {
  getSantaPostureProvidersHandler,
  getSantaPostureProvidersIdHandler,
  putSantaPostureProvidersIdHandler,
  deleteSantaPostureProvidersIdHandler,
  patchSantaPostureProvidersIdHandler,
} from '../routes'

export const santaPostureProvidersHandler = new Hono()
  .get(
    '/santa_posture_providers',
    getSantaPostureProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/santa_posture_providers/:id',
    getSantaPostureProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/santa_posture_providers/:id',
    putSantaPostureProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/santa_posture_providers/:id',
    deleteSantaPostureProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/santa_posture_providers/:id',
    patchSantaPostureProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
