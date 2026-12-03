import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { MergeRequestSchema } from '../components'

export const mergeHandler = new Hono().post(
  '/merge',
  sValidator('json', MergeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
