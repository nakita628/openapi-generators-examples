import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const taxonomiesHandler = new Hono()
  .get('/taxonomies/', (c) => { throw new Error('Not implemented') })
  .get(
    '/taxonomies/:taxonomy_id/',
    sValidator('param', z.object({ taxonomy_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
