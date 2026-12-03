import { Hono } from 'hono'
import { getPathHandler, putPathHandler, deletePathHandler, headPathHandler } from '../routes'

export const pathHandler = new Hono()
  .get(
    '/:Path',
    getPathHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Path',
    putPathHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Path',
    deletePathHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/:Path',
    headPathHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
