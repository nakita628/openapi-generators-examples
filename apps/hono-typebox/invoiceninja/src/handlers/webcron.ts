import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const webcronHandler = new Hono().get(
  '/webcron',
  tbValidator(
    'header',
    Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
