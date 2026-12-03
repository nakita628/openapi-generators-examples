import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { QueryRequestBodySchema } from '../components'

export const queryHandler = new Hono().post(
  '/query',
  sValidator('header', type({ 'box-version': "'2026.0'" })),
  sValidator('json', QueryRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
