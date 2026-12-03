import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { IdentificationTokenGenerationRequestSchema } from '../components'

export const visitorIdentificationHandler = new Hono().post(
  '/visitor-identification/2026-09/tokens/create',
  tbValidator('json', IdentificationTokenGenerationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
