import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ContentsRequestSchema } from '../components'

export const contentsHandler = new Hono().post(
  '/contents',
  sValidator('json', Schema.toStandardSchemaV1(ContentsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
