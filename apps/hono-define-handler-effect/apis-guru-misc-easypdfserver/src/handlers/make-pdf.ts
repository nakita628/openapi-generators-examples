import { Hono } from 'hono'
import { postMakePdfHandler } from '../routes'

export const makePdfHandler = new Hono().post(
  '/make-pdf',
  postMakePdfHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
