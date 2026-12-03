import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const providerHandler = new Hono().get(
  '/:provider/services.json',
  sValidator(
    'param',
    z.object({
      provider: z
        .string()
        .min(1)
        .max(255)
        .meta({ examples: ['apis.guru'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
