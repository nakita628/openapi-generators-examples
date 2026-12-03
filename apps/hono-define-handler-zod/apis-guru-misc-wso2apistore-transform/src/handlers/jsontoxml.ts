import { Hono } from 'hono'
import { postJsontoxmlHandler } from '../routes'

export const jsontoxmlHandler = new Hono().post(
  '/jsontoxml',
  postJsontoxmlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
