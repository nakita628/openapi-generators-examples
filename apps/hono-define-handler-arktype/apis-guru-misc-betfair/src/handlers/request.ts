import { Hono } from 'hono'
import { postRequestHandler } from '../routes'

export const requestHandler = new Hono().post(
  '/request',
  postRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
