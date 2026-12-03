import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const regionsHandler = new Hono().get(
  '/regions',
  sValidator('query', type({ lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" })),
  (c) => { throw new Error('Not implemented') },
)
