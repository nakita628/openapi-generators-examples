import { Hono } from 'hono'
import { getErrorsHandler } from '../routes'

export const errorsHandler = new Hono().get(
  '/errors',
  getErrorsHandler(async (c) => { throw new Error('Not implemented') }),
)
