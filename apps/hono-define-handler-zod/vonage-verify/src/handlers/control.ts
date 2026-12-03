import { Hono } from 'hono'
import { postControlFormatHandler } from '../routes'

export const controlHandler = new Hono().post(
  '/control/:format',
  postControlFormatHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
)
