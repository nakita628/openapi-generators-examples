import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const idsHandler = new Hono().get(
  '/ids',
  sValidator('query', type({ 'type?': "'health' | 'cemetery' | 'benefits' | 'vet_center'" })),
  (c) => { throw new Error('Not implemented') },
)
