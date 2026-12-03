import { Hono } from 'hono'
import {
  getPublicKeysHandler,
  postPublicKeysHandler,
  getPublicKeysIdHandler,
  deletePublicKeysIdHandler,
  patchPublicKeysIdHandler,
} from '../routes'

export const publicKeysHandler = new Hono()
  .get(
    '/public_keys',
    getPublicKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public_keys',
    postPublicKeysHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public_keys/:id',
    getPublicKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public_keys/:id',
    deletePublicKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/public_keys/:id',
    patchPublicKeysIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
