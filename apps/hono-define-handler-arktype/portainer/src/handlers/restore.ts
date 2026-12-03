import { Hono } from 'hono'
import { postRestoreHandler } from '../routes'

export const restoreHandler = new Hono().post(
  '/restore',
  postRestoreHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
