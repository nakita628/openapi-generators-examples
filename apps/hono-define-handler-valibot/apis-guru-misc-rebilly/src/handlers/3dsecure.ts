import { Hono } from 'hono'
import { get3dsecureHandler, post3dsecureHandler, get3dsecureIdHandler } from '../routes'

export const _3dsecureHandler = new Hono()
  .get(
    '/3dsecure',
    get3dsecureHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/3dsecure',
    post3dsecureHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/3dsecure/:id',
    get3dsecureIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
