import { Hono } from 'hono'
import { getErrorsHandler, getErrorsIdHandler } from '../routes'

export const errorsHandler = new Hono()
  .get(
    '/errors',
    getErrorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/errors/:id',
    getErrorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
