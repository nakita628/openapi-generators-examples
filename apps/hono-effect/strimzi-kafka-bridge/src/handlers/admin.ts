import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NewTopicSchema } from '../components'

export const adminHandler = new Hono().post(
  '/admin/topics',
  sValidator('json', Schema.toStandardSchemaV1(NewTopicSchema)),
  (c) => { throw new Error('Not implemented') },
)
