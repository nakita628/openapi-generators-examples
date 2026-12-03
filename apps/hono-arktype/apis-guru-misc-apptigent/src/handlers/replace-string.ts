import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputReplaceStringSchema } from '../components'

export const replaceStringHandler = new Hono().post(
  '/ReplaceString',
  sValidator('json', InputReplaceStringSchema),
  (c) => { throw new Error('Not implemented') },
)
