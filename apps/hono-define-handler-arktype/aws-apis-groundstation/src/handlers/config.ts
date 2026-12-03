import { Hono } from 'hono'
import {
  getConfigHandler,
  postConfigHandler,
  getConfigConfigTypeConfigIdHandler,
  putConfigConfigTypeConfigIdHandler,
  deleteConfigConfigTypeConfigIdHandler,
} from '../routes'

export const configHandler = new Hono()
  .get(
    '/config',
    getConfigHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/config',
    postConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/config/:configType/:configId',
    getConfigConfigTypeConfigIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/config/:configType/:configId',
    putConfigConfigTypeConfigIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/config/:configType/:configId',
    deleteConfigConfigTypeConfigIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
