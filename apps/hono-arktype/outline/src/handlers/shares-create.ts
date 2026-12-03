import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sharesCreateHandler = new Hono().post(
  '/shares.create',
  sValidator('json', type('unknown | unknown')),
  (c) => { throw new Error('Not implemented') },
)
