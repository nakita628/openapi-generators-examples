import { Hono } from 'hono'
import { getPassportsIdHandler, postPassportsIdHandler } from '../routes'

export const passportsHandler = new Hono()
  .get(
    '/passports/:id',
    getPassportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/passports/:id',
    postPassportsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
