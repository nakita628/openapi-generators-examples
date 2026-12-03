import { Hono } from 'hono'
import { postAuthoriseHandler } from '../routes'

export const authoriseHandler = new Hono().post(
  '/authorise',
  postAuthoriseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
