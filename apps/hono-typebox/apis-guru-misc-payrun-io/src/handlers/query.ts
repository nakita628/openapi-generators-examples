import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { QuerySchema } from '../components'

export const queryHandler = new Hono().post(
  '/Query',
  tbValidator(
    'header',
    Type.Object({
      authorization: Type.Optional(Type.String({ default: 'Auto' })),
      'api-version': Type.Optional(Type.String({ default: 'default' })),
    }),
  ),
  tbValidator('json', QuerySchema),
  (c) => { throw new Error('Not implemented') },
)
