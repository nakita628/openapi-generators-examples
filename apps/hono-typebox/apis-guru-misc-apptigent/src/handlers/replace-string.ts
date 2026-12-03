import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputReplaceStringSchema } from '../components'

export const replaceStringHandler = new Hono().post(
  '/ReplaceString',
  tbValidator('json', InputReplaceStringSchema),
  (c) => { throw new Error('Not implemented') },
)
