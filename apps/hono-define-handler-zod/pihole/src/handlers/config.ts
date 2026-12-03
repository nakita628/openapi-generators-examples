import { Hono } from 'hono'
import {
  getConfigHandler,
  patchConfigHandler,
  getConfigPropertiesHandler,
  getConfigElementHandler,
  putConfigElementValueHandler,
  deleteConfigElementValueHandler,
} from '../routes'

export const configHandler = new Hono()
  .get(
    '/config',
    getConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/config',
    patchConfigHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/config/_properties',
    getConfigPropertiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/config/:element',
    getConfigElementHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/config/:element/:value',
    putConfigElementValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/config/:element/:value',
    deleteConfigElementValueHandler(async (c) => { throw new Error('Not implemented') }),
  )
