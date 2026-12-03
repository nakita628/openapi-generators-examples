import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GenerateRequestSchema } from '../components'

export const generateStreamHandler = new Hono().post(
  '/generate_stream',
  sValidator('json', Schema.toStandardSchemaV1(GenerateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
