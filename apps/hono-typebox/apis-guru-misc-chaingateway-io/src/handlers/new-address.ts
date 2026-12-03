import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NewAddressRequestSchema } from '../components'

export const newAddressHandler = new Hono().post(
  '/newAddress',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', NewAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
