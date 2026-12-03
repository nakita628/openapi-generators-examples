import { Hono } from 'hono'
import {
  getVersionHandler,
  postVersionHandler,
  getVersionVersionIdHandler,
  putVersionVersionIdHandler,
  deleteVersionVersionIdHandler,
} from '../routes'

export const versionHandler = new Hono()
  .get(
    '/version',
    getVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/version',
    postVersionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/version/:versionId',
    getVersionVersionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/version/:versionId',
    putVersionVersionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/version/:versionId',
    deleteVersionVersionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
