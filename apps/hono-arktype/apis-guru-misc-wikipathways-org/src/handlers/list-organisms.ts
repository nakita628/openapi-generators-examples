import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listOrganismsHandler = new Hono().get(
  '/listOrganisms',
  sValidator('query', type({ 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" })),
  (c) => { throw new Error('Not implemented') },
)
