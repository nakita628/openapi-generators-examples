import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputReplaceStringSchema } from '../components'

export const replaceStringHandler = new Hono().post(
  '/ReplaceString',
  sValidator('json', Schema.toStandardSchemaV1(InputReplaceStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
