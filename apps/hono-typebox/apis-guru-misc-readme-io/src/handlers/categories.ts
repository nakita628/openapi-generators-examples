import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const categoriesHandler = new Hono()
  .get(
    '/categories/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator('header', Type.Object({ 'x-readme-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug/docs',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator('header', Type.Object({ 'x-readme-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
