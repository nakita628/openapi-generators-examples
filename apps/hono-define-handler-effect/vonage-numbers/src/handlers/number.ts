import { Hono } from 'hono'
import {
  postNumberBuyHandler,
  postNumberCancelHandler,
  getNumberSearchHandler,
  postNumberUpdateHandler,
} from '../routes'

export const numberHandler = new Hono()
  .post(
    '/number/buy',
    postNumberBuyHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/number/cancel',
    postNumberCancelHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/number/search',
    getNumberSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/number/update',
    postNumberUpdateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
