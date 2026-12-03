import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AccountApiKeyCreateRequestSchema, AccountApiKeyUpdateRequestSchema } from '../components'

export const apiKeyHandler = new Hono()
  .get(
    '/api_key',
    tbValidator('query', Type.Object({ account_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_key',
    tbValidator('query', Type.Object({ account_id: Type.Optional(Type.String()) })),
    tbValidator('json', AccountApiKeyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_key/:api_key_id',
    tbValidator(
      'param',
      Type.Object({
        api_key_id: Type.String({ pattern: '^[0-9a-fA-F]{40}$', minLength: 40, maxLength: 40 }),
      }),
    ),
    tbValidator('query', Type.Object({ account_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api_key/:api_key_id',
    tbValidator(
      'param',
      Type.Object({
        api_key_id: Type.String({ pattern: '^[0-9a-fA-F]{40}$', minLength: 40, maxLength: 40 }),
      }),
    ),
    tbValidator('query', Type.Object({ account_id: Type.Optional(Type.String()) })),
    tbValidator('json', AccountApiKeyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_key/:api_key_id',
    tbValidator(
      'param',
      Type.Object({
        api_key_id: Type.String({ pattern: '^[0-9a-fA-F]{40}$', minLength: 40, maxLength: 40 }),
      }),
    ),
    tbValidator('query', Type.Object({ account_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
