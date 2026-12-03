import { Hono } from 'hono'
import { postStartTestHandler } from '../routes'

export const startTestHandler = new Hono().post(
  '/StartTest',
  postStartTestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
