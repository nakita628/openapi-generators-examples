import { Hono } from 'hono'
import { postDeleteApplicationHandler } from '../routes'

export const deleteApplicationHandler = new Hono().post(
  '/DeleteApplication',
  postDeleteApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
