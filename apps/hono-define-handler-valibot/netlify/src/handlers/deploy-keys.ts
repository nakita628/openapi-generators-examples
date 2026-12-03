import { Hono } from 'hono'
import {
  getDeployKeysHandler,
  postDeployKeysHandler,
  getDeployKeysKeyIdHandler,
  deleteDeployKeysKeyIdHandler,
} from '../routes'

export const deployKeysHandler = new Hono()
  .get(
    '/deploy_keys',
    getDeployKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deploy_keys',
    postDeployKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/deploy_keys/:key_id',
    getDeployKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/deploy_keys/:key_id',
    deleteDeployKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
