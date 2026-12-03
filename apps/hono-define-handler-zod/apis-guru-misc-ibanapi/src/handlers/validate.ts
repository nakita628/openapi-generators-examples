import { Hono } from 'hono'
import { getValidateHandler } from '../routes'

export const validateHandler = new Hono().get(
  '/validate',
  getValidateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
