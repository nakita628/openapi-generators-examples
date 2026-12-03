import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AnswerRequestSchema } from '../components'

export const answerHandler = new Hono().post(
  '/answer',
  tbValidator('json', AnswerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
