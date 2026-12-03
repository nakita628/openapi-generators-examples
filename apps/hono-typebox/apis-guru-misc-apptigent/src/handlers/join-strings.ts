import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputJoinStringsSchema } from '../components'

export const joinStringsHandler = new Hono().post(
  '/JoinStrings',
  tbValidator('json', InputJoinStringsSchema),
  (c) => { throw new Error('Not implemented') },
)
