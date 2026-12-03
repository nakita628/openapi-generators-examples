import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CheckRequestSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check/:format',
  sValidator('param', type({ format: "'json' | 'xml'" })),
  sValidator('form', CheckRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
