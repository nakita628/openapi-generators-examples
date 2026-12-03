import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GenerateRequestSchema } from '../components'

export const generateStreamHandler = new Hono().post(
  '/generate_stream',
  tbValidator('json', GenerateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
