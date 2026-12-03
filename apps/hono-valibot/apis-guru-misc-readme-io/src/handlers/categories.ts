import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoriesHandler = new Hono()
  .get(
    '/categories/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator('header', v.object({ 'x-readme-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug/docs',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator('header', v.object({ 'x-readme-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
