import { Hono } from 'hono'
import { postFormatHandler } from '../routes'

export const formatHandler = new Hono().post(
  '/:format',
  postFormatHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
)
