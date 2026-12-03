import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GenerateRequestSchema } from '../components'

export const tokenizeHandler = new Hono().post(
  '/tokenize',
  tbValidator('json', GenerateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
