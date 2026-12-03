import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateAnswerRequestSchema } from '../components'

export const answersHandler = new Hono().post(
  '/answers',
  tbValidator('json', CreateAnswerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
