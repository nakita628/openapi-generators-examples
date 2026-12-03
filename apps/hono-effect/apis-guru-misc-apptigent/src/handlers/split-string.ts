import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputSplitStringSchema } from '../components'

export const splitStringHandler = new Hono().post(
  '/SplitString',
  sValidator('json', Schema.toStandardSchemaV1(InputSplitStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
