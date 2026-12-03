import { Hono } from 'hono'
import { postLoadHandler } from '../routes'

export const loadHandler = new Hono().post(
  '/load',
  postLoadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
