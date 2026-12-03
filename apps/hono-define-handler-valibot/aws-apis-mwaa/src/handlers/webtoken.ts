import { Hono } from 'hono'
import { postWebtokenNameHandler } from '../routes'

export const webtokenHandler = new Hono().post(
  '/webtoken/:Name',
  postWebtokenNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
