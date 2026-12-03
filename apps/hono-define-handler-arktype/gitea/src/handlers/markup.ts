import { Hono } from 'hono'
import { postMarkupHandler } from '../routes'

export const markupHandler = new Hono().post(
  '/markup',
  postMarkupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
