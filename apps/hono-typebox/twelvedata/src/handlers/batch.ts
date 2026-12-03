import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AdvancedRequestValueSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch',
  tbValidator('json', Type.Record(Type.String(), AdvancedRequestValueSchema)),
  (c) => { throw new Error('Not implemented') },
)
