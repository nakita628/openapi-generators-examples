import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hypernymsHandler = new Hono().get(
  '/hypernyms',
  sValidator(
    'query',
    z.object({
      family: z
        .string()
        .meta({ examples: ['{family_id}'] })
        .exactOptional(),
      maxLevel: z
        .string()
        .meta({ examples: ['{max_number_of_levels}'] })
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
