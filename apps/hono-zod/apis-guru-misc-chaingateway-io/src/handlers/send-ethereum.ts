import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SendEthereumRequestSchema } from '../components'

export const sendEthereumHandler = new Hono().post(
  '/sendEthereum',
  sValidator(
    'header',
    z.object({
      authorization: z.string().meta({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  sValidator('json', SendEthereumRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
