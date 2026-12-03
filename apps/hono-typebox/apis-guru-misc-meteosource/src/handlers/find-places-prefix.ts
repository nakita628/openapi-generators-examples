import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LanguageSchema } from '../components'

export const findPlacesPrefixHandler = new Hono().get(
  '/find_places_prefix',
  tbValidator(
    'query',
    Type.Object({
      text: Type.String({ description: 'Place name or ZIP code' }),
      language: Type.Optional(
        Type.Intersect([LanguageSchema], {
          default: 'en',
          description:
            'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
        }),
      ),
      key: Type.Optional(
        Type.String({
          description:
            'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
