import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ClassifyInputSchema } from '../components'

export const classifyHandler = new Hono().post(
  '/classify',
  tbValidator('json', ClassifyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
