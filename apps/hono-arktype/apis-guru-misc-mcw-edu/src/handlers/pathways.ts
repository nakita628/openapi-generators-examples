import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pathwaysHandler = new Hono()
  .get(
    '/pathways/diagrams/search/:searchString',
    sValidator('param', type({ searchString: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pathways/diagramsForCategory/:category',
    sValidator('param', type({ category: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
