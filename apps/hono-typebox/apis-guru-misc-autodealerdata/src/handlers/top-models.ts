import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const topModelsHandler = new Hono().get(
  '/topModels',
  tbValidator(
    'query',
    Type.Object({
      jwt: Type.String(),
      regionName: Type.Optional(Type.String({ default: 'REGION_STATE_CA' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
