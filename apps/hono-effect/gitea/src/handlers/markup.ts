import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MarkupOptionSchema } from '../components'

export const markupHandler = new Hono().post(
  '/markup',
  sValidator('json', Schema.toStandardSchemaV1(MarkupOptionSchema)),
  (c) => { throw new Error('Not implemented') },
)
