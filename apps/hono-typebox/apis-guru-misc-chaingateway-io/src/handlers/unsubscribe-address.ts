import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UnsubscribeAddressRequestSchema } from '../components'

export const unsubscribeAddressHandler = new Hono().post(
  '/unsubscribeAddress',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', UnsubscribeAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
