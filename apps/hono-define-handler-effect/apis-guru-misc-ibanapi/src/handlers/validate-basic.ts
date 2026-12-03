import { Hono } from 'hono'
import { getValidateBasicHandler } from '../routes'

export const validateBasicHandler = new Hono().get(
  '/validate-basic',
  getValidateBasicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
