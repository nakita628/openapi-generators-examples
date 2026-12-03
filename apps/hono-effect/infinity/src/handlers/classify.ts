import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ClassifyInputSchema } from '../components'

export const classifyHandler = new Hono().post(
  '/classify',
  sValidator('json', Schema.toStandardSchemaV1(ClassifyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
