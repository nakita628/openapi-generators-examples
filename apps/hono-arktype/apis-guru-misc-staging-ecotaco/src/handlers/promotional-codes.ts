import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const promotionalCodesHandler = new Hono()
  .get(
    '/promotional_codes',
    sValidator('header', type({ 'accept?': 'string', 'accept-language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/promotional_codes', sValidator('header', type({ 'accept?': 'string' })), (c) => { throw new Error('Not implemented') })
