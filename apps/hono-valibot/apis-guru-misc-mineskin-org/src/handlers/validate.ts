import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const validateHandler = new Hono()
  .get(
    '/validate/name/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('header', v.object({ 'user-agent': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/validate/uuid/:uuid',
    sValidator('param', v.object({ uuid: v.string() })),
    sValidator('header', v.object({ 'user-agent': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
