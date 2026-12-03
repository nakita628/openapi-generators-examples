import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { NewTopicSchema } from '../components'

export const adminHandler = new Hono().post(
  '/admin/topics',
  tbValidator('json', NewTopicSchema),
  (c) => { throw new Error('Not implemented') },
)
