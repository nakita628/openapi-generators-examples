import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AnswerRequestSchema } from '../components'

export const answerHandler = new Hono().post(
  '/answer',
  sValidator('json', AnswerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
