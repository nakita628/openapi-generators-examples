import { Hono } from 'hono'
import {
  getIruPostureProvidersIdHandler,
  putIruPostureProvidersIdHandler,
  deleteIruPostureProvidersIdHandler,
  patchIruPostureProvidersIdHandler,
  getIruPostureProvidersHandler,
} from '../routes'

export const iruPostureProvidersHandler = new Hono()
  .get(
    '/iru_posture_providers/:id',
    getIruPostureProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/iru_posture_providers/:id',
    putIruPostureProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/iru_posture_providers/:id',
    deleteIruPostureProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/iru_posture_providers/:id',
    patchIruPostureProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/iru_posture_providers',
    getIruPostureProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
