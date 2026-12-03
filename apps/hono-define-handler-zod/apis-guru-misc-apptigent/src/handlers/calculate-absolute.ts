import { Hono } from 'hono'
import { postCalculateAbsoluteHandler } from '../routes'

export const calculateAbsoluteHandler = new Hono().post(
  '/CalculateAbsolute',
  postCalculateAbsoluteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
