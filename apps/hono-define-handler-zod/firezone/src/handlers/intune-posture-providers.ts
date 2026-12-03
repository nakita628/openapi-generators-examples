import { Hono } from 'hono'
import {
  getIntunePostureProvidersIdHandler,
  putIntunePostureProvidersIdHandler,
  deleteIntunePostureProvidersIdHandler,
  patchIntunePostureProvidersIdHandler,
  getIntunePostureProvidersHandler,
} from '../routes'

export const intunePostureProvidersHandler = new Hono()
  .get(
    '/intune_posture_providers/:id',
    getIntunePostureProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/intune_posture_providers/:id',
    putIntunePostureProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/intune_posture_providers/:id',
    deleteIntunePostureProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/intune_posture_providers/:id',
    patchIntunePostureProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/intune_posture_providers',
    getIntunePostureProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
