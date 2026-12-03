import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GenerateRequestSchema } from '../components'

export const generateHandler = new Hono().post(
  '/generate',
  sValidator('json', GenerateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
