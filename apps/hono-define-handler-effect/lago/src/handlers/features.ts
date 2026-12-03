import { Hono } from 'hono'
import {
  getFeaturesHandler,
  postFeaturesHandler,
  getFeaturesCodeHandler,
  putFeaturesCodeHandler,
  deleteFeaturesCodeHandler,
  deleteFeaturesCodePrivilegesPrivilegeCodeHandler,
} from '../routes'

export const featuresHandler = new Hono()
  .get(
    '/features',
    getFeaturesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/features',
    postFeaturesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/features/:code',
    getFeaturesCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/features/:code',
    putFeaturesCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/features/:code',
    deleteFeaturesCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/features/:code/privileges/:privilege_code',
    deleteFeaturesCodePrivilegesPrivilegeCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
