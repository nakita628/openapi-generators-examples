import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const taxonomiesHandler = new Hono()
  .get('/taxonomies/', (c) => { throw new Error('Not implemented') })
  .get(
    '/taxonomies/:taxonomy_id/',
    tbValidator('param', Type.Object({ taxonomy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
