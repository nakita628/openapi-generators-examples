import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputSplitStringSchema } from '../components'

export const splitStringHandler = new Hono().post(
  '/SplitString',
  sValidator('json', InputSplitStringSchema),
  (c) => { throw new Error('Not implemented') },
)
