import { Hono } from 'hono'
import {
  getExtensionsHandler,
  postExtensionsHandler,
  getExtensionsIdHandler,
  putExtensionsIdHandler,
  deleteExtensionsIdHandler,
  postExtensionsIdEnableHandler,
} from '../routes'

export const extensionsHandler = new Hono()
  .get(
    '/extensions',
    getExtensionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extensions',
    postExtensionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extensions/:id',
    getExtensionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extensions/:id',
    putExtensionsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extensions/:id',
    deleteExtensionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extensions/:id/enable',
    postExtensionsIdEnableHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
