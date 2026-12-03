import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const clipsHandler = new Hono().get(
  '/clips/:pid',
  tbValidator(
    'param',
    Type.Object({
      pid: Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
      rights: Type.Optional(
        Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
          default: 'web',
        }),
      ),
      availability: Type.Optional(
        Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
