import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ApiKeyParamSchema } from '../components'

export const cleanseHandler = new Hono().post(
  '/cleanse/addresses',
  tbValidator('query', Type.Object({ api_key: Type.Optional(ApiKeyParamSchema) })),
  tbValidator(
    'json',
    Type.Object({
      query: Type.String({
        description: 'Freeform address input to cleanse\n',
        examples: ['10 Downing Street, London, SW2A 2BN'],
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
