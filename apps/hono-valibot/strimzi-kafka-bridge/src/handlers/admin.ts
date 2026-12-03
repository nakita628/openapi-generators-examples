import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { NewTopicSchema } from '../components'

export const adminHandler = new Hono().post(
  '/admin/topics',
  sValidator('json', NewTopicSchema),
  (c) => { throw new Error('Not implemented') },
)
