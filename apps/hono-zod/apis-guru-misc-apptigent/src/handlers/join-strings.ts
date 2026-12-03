import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputJoinStringsSchema } from '../components'

export const joinStringsHandler = new Hono().post(
  '/JoinStrings',
  sValidator('json', InputJoinStringsSchema),
  (c) => { throw new Error('Not implemented') },
)
