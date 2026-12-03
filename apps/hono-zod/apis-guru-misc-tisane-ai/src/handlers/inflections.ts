import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const inflectionsHandler = new Hono().get(
  '/inflections',
  sValidator(
    'query',
    z.object({
      language: z
        .string()
        .meta({ examples: ['{language_code}'] })
        .exactOptional(),
      lexeme: z
        .string()
        .meta({ examples: ['{lexeme_id}'] })
        .exactOptional(),
      family: z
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
