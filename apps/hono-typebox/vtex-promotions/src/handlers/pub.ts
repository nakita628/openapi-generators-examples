import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CalculatediscountsandtaxesBundlesRequestSchema } from '../components'

export const pubHandler = new Hono().post(
  '/pub/bundles',
  tbValidator(
    'header',
    Type.Object({
      'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      accept: Type.Optional(Type.String({ default: 'application/json' })),
    }),
  ),
  tbValidator('json', CalculatediscountsandtaxesBundlesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
