import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { IdentificationTokenGenerationRequestSchema } from '../components'

export const visitorIdentificationHandler = new Hono().post(
  '/visitor-identification/2026-09/tokens/create',
  sValidator('json', IdentificationTokenGenerationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
