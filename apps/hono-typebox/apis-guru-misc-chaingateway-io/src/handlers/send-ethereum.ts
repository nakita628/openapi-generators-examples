import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SendEthereumRequestSchema } from '../components'

export const sendEthereumHandler = new Hono().post(
  '/sendEthereum',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', SendEthereumRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
