import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pathwaysHandler = new Hono()
  .get(
    '/pathways/diagrams/search/:searchString',
    sValidator('param', z.object({ searchString: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pathways/diagramsForCategory/:category',
    sValidator('param', z.object({ category: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
