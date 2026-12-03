import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const languagesHandler = new Hono().get(
  '/languages',
  sValidator('query', type({ 'filter?': "'texttracks'" })),
  (c) => { throw new Error('Not implemented') },
)
