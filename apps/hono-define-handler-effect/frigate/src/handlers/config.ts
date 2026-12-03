import { Hono } from 'hono'
import {
  getConfigSchemaJsonHandler,
  getConfigHandler,
  getConfigRawPathsHandler,
  getConfigRawHandler,
  postConfigSaveHandler,
  putConfigSetHandler,
} from '../routes'

export const configHandler = new Hono()
  .get(
    '/config/schema.json',
    getConfigSchemaJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/config',
    getConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/config/raw_paths',
    getConfigRawPathsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/config/raw',
    getConfigRawHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/config/save',
    postConfigSaveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/config/set',
    putConfigSetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
