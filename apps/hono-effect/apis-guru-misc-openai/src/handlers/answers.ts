import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateAnswerRequestSchema } from '../components'

export const answersHandler = new Hono().post(
  '/answers',
  sValidator('json', Schema.toStandardSchemaV1(CreateAnswerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
