import { Hono } from 'hono'
import {
  getModelsHandler,
  postModelsHandler,
  getModelsFullNameHandler,
  deleteModelsFullNameHandler,
  patchModelsFullNameHandler,
  postModelsVersionsHandler,
  getModelsFullNameVersionsHandler,
  getModelsFullNameVersionsVersionHandler,
  deleteModelsFullNameVersionsVersionHandler,
  patchModelsFullNameVersionsVersionHandler,
  patchModelsFullNameVersionsVersionFinalizeHandler,
} from '../routes'

export const modelsHandler = new Hono()
  .get(
    '/models',
    getModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/models',
    postModelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/models/:full_name',
    getModelsFullNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/models/:full_name',
    deleteModelsFullNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/models/:full_name',
    patchModelsFullNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/models/versions',
    postModelsVersionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/models/:full_name/versions',
    getModelsFullNameVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/models/:full_name/versions/:version',
    getModelsFullNameVersionsVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/models/:full_name/versions/:version',
    deleteModelsFullNameVersionsVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/models/:full_name/versions/:version',
    patchModelsFullNameVersionsVersionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/models/:full_name/versions/:version/finalize',
    patchModelsFullNameVersionsVersionFinalizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
