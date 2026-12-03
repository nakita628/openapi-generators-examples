import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const validateHandler = new Hono()
  .get(
    '/validate/name/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('header', z.object({ 'user-agent': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/validate/uuid/:uuid',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator('header', z.object({ 'user-agent': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
