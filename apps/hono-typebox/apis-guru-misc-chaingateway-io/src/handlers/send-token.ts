import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SendTokenRequestSchema } from '../components'

export const sendTokenHandler = new Hono().post(
  '/sendToken',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', SendTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
