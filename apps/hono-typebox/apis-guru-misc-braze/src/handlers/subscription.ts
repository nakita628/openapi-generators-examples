import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const subscriptionHandler = new Hono()
  .get(
    '/subscription/status/get',
    tbValidator(
      'query',
      Type.Object({
        subscription_group_id: Type.Optional(
          Type.String({ examples: ['{{subscription_group_id}}'] }),
        ),
        external_id: Type.Optional(Type.String({ examples: ['{{external_identifier}}'] })),
        phone: Type.Optional(Type.String({ examples: ['+11112223333'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription/user/status',
    tbValidator(
      'query',
      Type.Object({
        external_id: Type.Optional(Type.String({ examples: ['{{external_id}}'] })),
        limit: Type.Optional(Type.String({ examples: ['100'] })),
        offset: Type.Optional(Type.String({ examples: ['1'] })),
        phone: Type.Optional(Type.String({ examples: ['+11112223333'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
