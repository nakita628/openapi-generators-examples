import { Hono } from 'hono'
import { postUpdateDataRetentionHandler } from '../routes'

export const updateDataRetentionHandler = new Hono().post(
  '/updateDataRetention',
  postUpdateDataRetentionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
