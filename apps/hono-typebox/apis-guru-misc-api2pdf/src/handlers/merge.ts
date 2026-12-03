import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { MergeRequestSchema } from '../components'

export const mergeHandler = new Hono().post(
  '/merge',
  tbValidator('json', MergeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
