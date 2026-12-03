import { Hono } from 'hono'
import { getValidateHandler } from '../routes'

export const validateHandler = new Hono().get(
  '/validate',
  getValidateHandler(async (c) => { throw new Error('Not implemented') }),
)
