import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LanguageSchema } from '../components'

export const nearestPlaceHandler = new Hono().get(
  '/nearest_place',
  sValidator(
    'query',
    z.object({
      lat: z
        .string()
        .meta({ description: 'Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4' }),
      lon: z
        .string()
        .meta({ description: 'Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4' }),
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
