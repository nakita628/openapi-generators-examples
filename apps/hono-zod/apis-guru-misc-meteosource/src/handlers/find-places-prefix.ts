import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LanguageSchema } from '../components'

export const findPlacesPrefixHandler = new Hono().get(
  '/find_places_prefix',
  sValidator(
    'query',
    z.object({
      text: z.string().meta({ description: 'Place name or ZIP code' }),
      language: LanguageSchema.default('en')
        .meta({
          description:
            'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
        })
        .exactOptional(),
      key: z
        .string()
        .meta({
          description:
            'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
