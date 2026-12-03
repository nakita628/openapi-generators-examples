import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ClassifyInputSchema } from '../components'

export const classifyHandler = new Hono().post(
  '/classify',
  sValidator('json', ClassifyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
