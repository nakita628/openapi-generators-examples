import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SubscribeAddressRequestSchema } from '../components'

export const subscribeAddressHandler = new Hono().post(
  '/subscribeAddress',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', SubscribeAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
