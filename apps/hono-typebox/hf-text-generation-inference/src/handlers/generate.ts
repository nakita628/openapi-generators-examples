import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GenerateRequestSchema } from '../components'

export const generateHandler = new Hono().post(
  '/generate',
  tbValidator('json', GenerateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
