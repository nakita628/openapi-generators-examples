import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ComptageRequestSchema } from '../components'

export const comptageHandler = new Hono().post(
  '/comptage',
  sValidator('json', ComptageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
