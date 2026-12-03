import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pathwaysHandler = new Hono()
  .get(
    '/pathways/diagrams/search/:searchString',
    tbValidator('param', Type.Object({ searchString: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pathways/diagramsForCategory/:category',
    tbValidator('param', Type.Object({ category: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
