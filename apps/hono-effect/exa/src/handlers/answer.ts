import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AnswerRequestSchema } from '../components'

export const answerHandler = new Hono().post(
  '/answer',
  sValidator('json', Schema.toStandardSchemaV1(AnswerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
