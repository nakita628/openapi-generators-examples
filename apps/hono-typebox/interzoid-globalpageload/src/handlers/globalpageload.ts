import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const globalpageloadHandler = new Hono().get(
  '/globalpageload',
  tbValidator(
    'query',
    Type.Object({ license: Type.String(), origin: Type.String(), url: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
