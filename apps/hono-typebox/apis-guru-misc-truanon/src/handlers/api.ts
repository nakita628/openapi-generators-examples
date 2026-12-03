import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/get_profile',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String({ examples: ['{{your-member-id}}'] })),
        service: Type.Optional(Type.String({ examples: ['{{service-identifier}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/request_token',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String({ examples: ['{{your-member-id}}'] })),
        service: Type.Optional(Type.String({ examples: ['{{service-identifier}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
