import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateAnswerRequestSchema } from '../components'

export const answersHandler = new Hono().post(
  '/answers',
  sValidator('json', CreateAnswerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
