import { Hono } from 'hono'
import { postExtractHandler, getExtractIdHandler } from '../routes'

export const extractHandler = new Hono()
  .post(
    '/extract',
    postExtractHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extract/:id',
    getExtractIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
