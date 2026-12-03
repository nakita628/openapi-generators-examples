import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const taxonomiesHandler = new Hono()
  .get('/taxonomies/', (c) => { throw new Error('Not implemented') })
  .get(
    '/taxonomies/:taxonomy_id/',
    sValidator('param', v.object({ taxonomy_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
