import { Hono } from 'hono'
import { postTagStreamHandler } from '../routes'

export const tagStreamHandler = new Hono().post(
  '/tagStream',
  postTagStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
