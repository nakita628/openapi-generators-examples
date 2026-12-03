import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputStringSchema } from '../components'

export const urlEncodeHandler = new Hono().post(
  '/URLEncode',
  sValidator('json', Schema.toStandardSchemaV1(InputStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
