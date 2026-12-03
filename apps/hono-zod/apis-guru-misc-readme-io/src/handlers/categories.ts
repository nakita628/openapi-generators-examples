import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoriesHandler = new Hono()
  .get(
    '/categories/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('header', z.object({ 'x-readme-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug/docs',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('header', z.object({ 'x-readme-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
