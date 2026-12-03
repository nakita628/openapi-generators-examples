import { Hono } from 'hono'
import { postEphemeridesHandler } from '../routes'

export const ephemeridesHandler = new Hono().post(
  '/ephemerides',
  postEphemeridesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
