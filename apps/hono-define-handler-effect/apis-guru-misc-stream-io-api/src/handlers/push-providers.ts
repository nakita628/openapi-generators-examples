import { Hono } from 'hono'
import {
  getPushProvidersHandler,
  postPushProvidersHandler,
  deletePushProvidersTypeNameHandler,
} from '../routes'

export const pushProvidersHandler = new Hono()
  .get(
    '/push_providers',
    getPushProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/push_providers',
    postPushProvidersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/push_providers/:type/:name',
    deletePushProvidersTypeNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
