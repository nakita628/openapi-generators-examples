import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetExchangeRateRequestSchema } from '../components'

export const getExchangeRateHandler = new Hono().post(
  '/getExchangeRate',
  sValidator(
    'header',
    z.object({
      authorization: z.string().meta({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  sValidator('json', GetExchangeRateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
