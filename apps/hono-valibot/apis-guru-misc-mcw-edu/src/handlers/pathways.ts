import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pathwaysHandler = new Hono()
  .get(
    '/pathways/diagrams/search/:searchString',
    sValidator('param', v.object({ searchString: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pathways/diagramsForCategory/:category',
    sValidator('param', v.object({ category: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
