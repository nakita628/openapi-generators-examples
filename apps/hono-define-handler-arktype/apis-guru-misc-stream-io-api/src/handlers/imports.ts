import { Hono } from 'hono'
import { getImportsHandler, postImportsHandler, getImportsIdHandler } from '../routes'

export const importsHandler = new Hono()
  .get(
    '/imports',
    getImportsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/imports',
    postImportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/imports/:id',
    getImportsIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
