import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CheckRequestSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check/:format',
  sValidator('param', v.object({ format: v.picklist(['json', 'xml']) })),
  sValidator('form', CheckRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
