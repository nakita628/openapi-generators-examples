import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ImportAddressRequestSchema } from '../components'

export const importAddressHandler = new Hono().post(
  '/importAddress',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', ImportAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
