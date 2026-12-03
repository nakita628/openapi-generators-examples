import { Hono } from 'hono'
import {
  getObjectsObjectIdHandler,
  postObjectsObjectIdHandler,
  optionsObjectsObjectIdHandler,
  postObjectsHandler,
  optionsObjectsHandler,
  getObjectsObjectIdAccessAccessIdHandler,
  postObjectsObjectIdAccessAccessIdHandler,
  postObjectsAccessHandler,
} from '../routes'

export const objectsHandler = new Hono()
  .get(
    '/objects/:object_id',
    getObjectsObjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/objects/:object_id',
    postObjectsObjectIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/objects/:object_id',
    optionsObjectsObjectIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/objects',
    postObjectsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/objects',
    optionsObjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/objects/:object_id/access/:access_id',
    getObjectsObjectIdAccessAccessIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/objects/:object_id/access/:access_id',
    postObjectsObjectIdAccessAccessIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/objects/access',
    postObjectsAccessHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
