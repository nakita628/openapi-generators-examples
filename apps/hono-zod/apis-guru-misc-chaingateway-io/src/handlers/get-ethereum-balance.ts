import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetEthereumBalanceRequestSchema } from '../components'

export const getEthereumBalanceHandler = new Hono().post(
  '/getEthereumBalance',
  sValidator(
    'header',
    z.object({
      authorization: z.string().meta({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  sValidator('json', GetEthereumBalanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
