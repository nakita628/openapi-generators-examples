import { Hono } from 'hono'
import { postGenerateHandler } from '../routes'

export const generateHandler = new Hono().post(
  '/generate',
  postGenerateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
