import { Hono } from 'hono'
import { postDetectHandler } from '../routes'

export const detectHandler = new Hono().post(
  '/detect',
  postDetectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
