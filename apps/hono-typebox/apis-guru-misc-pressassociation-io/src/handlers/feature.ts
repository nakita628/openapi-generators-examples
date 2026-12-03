import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const featureHandler = new Hono()
  .get(
    '/feature',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String({ default: 'netflix-monthly' })),
        date: Type.Optional(Type.String({ pattern: 'date', default: '2018-09-15' })),
        start: Type.Optional(Type.String({ pattern: 'date', default: '2018-09-15' })),
        end: Type.Optional(Type.String({ pattern: 'date', default: '2018-10-15' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feature/:featureId',
    tbValidator('param', Type.Object({ featureId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
