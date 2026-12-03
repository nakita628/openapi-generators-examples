import { Hono } from 'hono'
import { postGetProfileHandler } from '../routes'

export const getProfileHandler = new Hono().post(
  '/get_profile',
  postGetProfileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
