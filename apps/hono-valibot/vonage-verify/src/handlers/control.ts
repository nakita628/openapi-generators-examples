import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ControlRequestSchema } from '../components'

export const controlHandler = new Hono().post(
  '/control/:format',
  sValidator('param', v.object({ format: v.picklist(['json', 'xml']) })),
  sValidator('form', ControlRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
