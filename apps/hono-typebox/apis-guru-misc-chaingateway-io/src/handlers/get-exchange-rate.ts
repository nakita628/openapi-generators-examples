import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetExchangeRateRequestSchema } from '../components'

export const getExchangeRateHandler = new Hono().post(
  '/getExchangeRate',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', GetExchangeRateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
