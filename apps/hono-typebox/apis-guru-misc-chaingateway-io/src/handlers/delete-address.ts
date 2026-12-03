import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DeleteAddressRequestSchema } from '../components'

export const deleteAddressHandler = new Hono().post(
  '/deleteAddress',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', DeleteAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
