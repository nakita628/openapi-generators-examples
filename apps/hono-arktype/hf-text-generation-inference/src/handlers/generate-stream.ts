import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GenerateRequestSchema } from '../components'

export const generateStreamHandler = new Hono().post(
  '/generate_stream',
  sValidator('json', GenerateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
