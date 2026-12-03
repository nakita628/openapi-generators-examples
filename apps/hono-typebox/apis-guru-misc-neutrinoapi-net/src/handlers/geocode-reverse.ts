import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const geocodeReverseHandler = new Hono().get(
  '/geocode-reverse',
  tbValidator(
    'query',
    Type.Object({
      latitude: Type.String(),
      longitude: Type.String(),
      'language-code': Type.Optional(Type.String({ default: 'en' })),
      zoom: Type.Optional(Type.String({ default: 'address' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
