import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const valuesHandler = new Hono().get(
  '/values',
  sValidator(
    'query',
    z.object({
      language: z
        .string()
        .meta({ examples: ['{language_code}'] })
        .exactOptional(),
      type: z
        .string()
        .meta({ examples: ['{Grammar/Style/Semantics}'] })
        .exactOptional(),
      description: z
        .string()
        .meta({ examples: ['{feature_list_name}'] })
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
