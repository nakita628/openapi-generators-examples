import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getHandler = new Hono()
  .get('/get/delay', sValidator('header', z.object({ 'user-agent': z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/get/id/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'user-agent': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/list/:page',
    sValidator(
      'param',
      z.object({
        page: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'user-agent': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/uuid/:uuid',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('header', z.object({ 'user-agent': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
