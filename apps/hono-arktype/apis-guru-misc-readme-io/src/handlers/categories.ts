import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoriesHandler = new Hono()
  .get(
    '/categories/:slug',
    sValidator('param', type({ slug: 'string' })),
    sValidator('header', type({ 'x-readme-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug/docs',
    sValidator('param', type({ slug: 'string' })),
    sValidator('header', type({ 'x-readme-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
