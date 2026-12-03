import { Hono } from 'hono'
import { postValidateEntityHandler } from '../routes'

export const validateEntityHandler = new Hono().post(
  '/validate-entity',
  postValidateEntityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
