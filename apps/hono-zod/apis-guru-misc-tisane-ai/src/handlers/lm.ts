import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const lmHandler = new Hono().get(
  '/lm/family',
  sValidator(
    'query',
    z.object({
      id: z
        .string()
        .meta({ examples: ['{family_id}'] })
        .exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'ocp-apim-subscription-key': z
        .string()
        .meta({ examples: ['{{apiKey}}'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
