import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dataHandler = new Hono()
  .get(
    '/data/ip-geolocation-full',
    tbValidator(
      'query',
      Type.Object({
        ip: Type.Optional(Type.String({ examples: ['193.114.112.122'] })),
        localityLanguage: Type.Optional(Type.String({ examples: ['en'] })),
        key: Type.Optional(Type.String({ examples: ['{{API KEY}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/ip-geolocation-with-confidence',
    tbValidator(
      'query',
      Type.Object({
        ip: Type.Optional(Type.String({ examples: ['193.114.112.122'] })),
        localityLanguage: Type.Optional(Type.String({ examples: ['en'] })),
        key: Type.Optional(Type.String({ examples: ['{{API KEY}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
