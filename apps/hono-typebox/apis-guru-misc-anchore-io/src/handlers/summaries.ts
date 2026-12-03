import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const summariesHandler = new Hono().get(
  '/summaries/imagetags',
  tbValidator(
    'query',
    Type.Object({
      image_status: Type.Optional(
        Type.Array(
          Type.Union([Type.Literal('all'), Type.Literal('active'), Type.Literal('deleting')]),
          { default: ['active'] },
        ),
      ),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
