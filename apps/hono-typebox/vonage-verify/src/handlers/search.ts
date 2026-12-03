import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ApiKeySchema, ApiSecretSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search/:format',
  tbValidator(
    'param',
    Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('xml')]) }),
  ),
  tbValidator(
    'query',
    Type.Object({
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      request_id: Type.String(),
      request_ids: Type.Optional(
        Type.Array(Type.String({ examples: ['abcdef0123456789abcdef0123456789'] }), {
          maxItems: 10,
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
