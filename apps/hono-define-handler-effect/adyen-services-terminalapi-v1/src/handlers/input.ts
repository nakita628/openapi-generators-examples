import { Hono } from 'hono'
import { postInputHandler } from '../routes'

export const inputHandler = new Hono().post(
  '/input',
  postInputHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
