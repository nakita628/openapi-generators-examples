import { Hono } from 'hono'
import { getPostcodesPostcodeHandler } from '../routes'

export const postcodesHandler = new Hono().get(
  '/postcodes/:postcode',
  getPostcodesPostcodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
