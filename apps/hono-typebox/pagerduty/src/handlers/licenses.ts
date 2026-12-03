import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const licensesHandler = new Hono().get(
  '/licenses',
  tbValidator(
    'header',
    Type.Object({
      accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
      'content-type': Type.Optional(
        Type.Literal('application/json', { default: 'application/json' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
