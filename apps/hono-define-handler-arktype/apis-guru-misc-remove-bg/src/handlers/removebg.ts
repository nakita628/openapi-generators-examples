import { Hono } from 'hono'
import { postRemovebgHandler } from '../routes'

export const removebgHandler = new Hono().post(
  '/removebg',
  postRemovebgHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
