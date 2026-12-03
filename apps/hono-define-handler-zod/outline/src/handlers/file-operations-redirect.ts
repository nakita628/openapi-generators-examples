import { Hono } from 'hono'
import { postFileOperationsRedirectHandler } from '../routes'

export const fileOperationsRedirectHandler = new Hono().post(
  '/fileOperations.redirect',
  postFileOperationsRedirectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
