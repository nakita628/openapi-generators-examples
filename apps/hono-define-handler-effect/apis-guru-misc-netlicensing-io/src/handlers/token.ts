import { Hono } from 'hono'
import {
  getTokenHandler,
  postTokenHandler,
  getTokenTokenNumberHandler,
  deleteTokenTokenNumberHandler,
} from '../routes'

export const tokenHandler = new Hono()
  .get(
    '/token',
    getTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/token',
    postTokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/token/:tokenNumber',
    getTokenTokenNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/token/:tokenNumber',
    deleteTokenTokenNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
