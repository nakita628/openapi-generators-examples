import { Hono } from 'hono'
import { postMagiclinkHandler } from '../routes'

export const magiclinkHandler = new Hono().post(
  '/magiclink',
  postMagiclinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
