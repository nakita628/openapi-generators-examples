import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const networksHandler = new Hono().get(
  '/networks',
  tbValidator(
    'header',
    Type.Object({
      'trakt-api-version': Type.Optional(Type.String()),
      'trakt-api-key': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
