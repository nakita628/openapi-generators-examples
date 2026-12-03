import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const yourPullDocRequestApiPathHandler = new Hono().post(
  '/Your Pull DOC Request API Path',
  sValidator('header', type({ 'content-type?': 'string', 'x-digilocker-hmac?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
