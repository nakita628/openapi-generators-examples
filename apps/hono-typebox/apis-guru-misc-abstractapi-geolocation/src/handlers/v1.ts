import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono().get(
  '/v1/',
  tbValidator(
    'query',
    Type.Object({
      api_key: Type.String(),
      ip_address: Type.Optional(Type.String({ examples: ['195.154.25.40'] })),
      fields: Type.Optional(Type.String({ examples: ['country,city,timezone'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
