import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ComptageRequestSchema } from '../components'

export const comptageHandler = new Hono().post(
  '/comptage',
  sValidator('json', Schema.toStandardSchemaV1(ComptageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
