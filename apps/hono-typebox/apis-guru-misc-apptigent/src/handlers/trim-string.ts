import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputTrimStringSchema } from '../components'

export const trimStringHandler = new Hono().post(
  '/TrimString',
  tbValidator('json', InputTrimStringSchema),
  (c) => { throw new Error('Not implemented') },
)
