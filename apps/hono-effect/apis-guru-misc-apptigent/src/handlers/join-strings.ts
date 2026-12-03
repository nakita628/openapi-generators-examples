import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputJoinStringsSchema } from '../components'

export const joinStringsHandler = new Hono().post(
  '/JoinStrings',
  sValidator('json', Schema.toStandardSchemaV1(InputJoinStringsSchema)),
  (c) => { throw new Error('Not implemented') },
)
