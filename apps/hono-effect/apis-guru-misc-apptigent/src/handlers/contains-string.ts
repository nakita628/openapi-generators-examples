import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputStringContainsSchema } from '../components'

export const containsStringHandler = new Hono().post(
  '/ContainsString',
  sValidator('json', Schema.toStandardSchemaV1(InputStringContainsSchema)),
  (c) => { throw new Error('Not implemented') },
)
