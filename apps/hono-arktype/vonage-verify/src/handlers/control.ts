import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ControlRequestSchema } from '../components'

export const controlHandler = new Hono().post(
  '/control/:format',
  sValidator('param', type({ format: "'json' | 'xml'" })),
  sValidator('form', ControlRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
