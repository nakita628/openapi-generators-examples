import { Hono } from 'hono'
import { postClitokenNameHandler } from '../routes'

export const clitokenHandler = new Hono().post(
  '/clitoken/:Name',
  postClitokenNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
