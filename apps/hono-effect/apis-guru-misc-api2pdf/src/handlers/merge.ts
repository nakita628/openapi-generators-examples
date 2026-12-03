import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MergeRequestSchema } from '../components'

export const mergeHandler = new Hono().post(
  '/merge',
  sValidator('json', Schema.toStandardSchemaV1(MergeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
