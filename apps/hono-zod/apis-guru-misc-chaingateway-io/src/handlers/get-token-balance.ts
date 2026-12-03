import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetTokenBalanceRequestSchema } from '../components'

export const getTokenBalanceHandler = new Hono().post(
  '/getTokenBalance',
  sValidator(
    'header',
    z.object({
      authorization: z.string().meta({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  sValidator('json', GetTokenBalanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
