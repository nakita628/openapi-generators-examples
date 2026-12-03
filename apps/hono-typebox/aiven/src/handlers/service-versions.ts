import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const serviceVersionsHandler = new Hono().get(
  '/service_versions',
  tbValidator(
    'query',
    Type.Object({
      visible_until: Type.Optional(
        Type.Union([Type.Literal('end-of-availability'), Type.Literal('end-of-life')], {
          default: 'end-of-availability',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
