import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputSplitStringSchema } from '../components'

export const splitStringHandler = new Hono().post(
  '/SplitString',
  tbValidator('json', InputSplitStringSchema),
  (c) => { throw new Error('Not implemented') },
)
