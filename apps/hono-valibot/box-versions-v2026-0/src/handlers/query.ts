import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { QueryRequestBodySchema } from '../components'

export const queryHandler = new Hono().post(
  '/query',
  sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
  sValidator('json', QueryRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
